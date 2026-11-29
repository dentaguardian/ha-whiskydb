"""WhiskyDB config flow.

Based on the config flow of ha-whisky (Jérémie Silvent) and thus on
Millésime (Redsklns) — derivative projects, see LICENSE.
"""
from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResult

from . import (AI_BASE_URL_DEFAULT, DEFAULT_BASE_CURRENCY, DEFAULT_FX_RATES,
               DOMAIN, _clean_currency, _parse_fx_rates, _web_search_default)


def _clean_key(raw: str | None) -> str:
    """Cleans a pasted API key (whitespace, copied quotes)."""
    key = (raw or "").strip()
    if len(key) >= 2 and key[0] in "\"'" and key[-1] in "\"'":
        key = key[1:-1].strip()
    return key


def _clean_base(raw: str | None) -> str:
    """Cleans the endpoint URL (whitespace, trailing slash)."""
    return ((raw or "").strip() or AI_BASE_URL_DEFAULT).rstrip("/")


def _key_looks_invalid(key: str) -> bool:
    """Lenient check: the key is only rejected on obvious errors."""
    if not key:
        return False  # empty = no key, allowed (manual entry only)
    if any(c.isspace() for c in key):
        return True
    if len(key) < 20:
        return True
    return False


class WhiskyDBConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Config flow for WhiskyDB."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """First setup step."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        errors: dict[str, str] = {}

        if user_input is not None:
            key = _clean_key(user_input.get("ai_api_key"))
            if _key_looks_invalid(key):
                errors["ai_api_key"] = "invalid_key"
            else:
                user_input["ai_api_key"] = key
                user_input["ai_base_url"] = _clean_base(user_input.get("ai_base_url"))
                return self.async_create_entry(
                    title=user_input.get("collection_name", "WhiskyDB"),
                    data=user_input,
                )

        return self.async_show_form(
            step_id="user",
            errors=errors,
            data_schema=vol.Schema({
                vol.Required("collection_name", default="WhiskyDB"): str,
                vol.Optional("ai_api_key", default=""): str,
                vol.Optional("ai_base_url", default=AI_BASE_URL_DEFAULT): str,
            }),
        )

    @staticmethod
    def async_get_options_flow(config_entry):
        """Returns the options flow (change key/endpoint after setup)."""
        return WhiskyDBOptionsFlow(config_entry)


class WhiskyDBOptionsFlow(config_entries.OptionsFlow):
    """Allows changing the API key and AI endpoint after setup."""

    def __init__(self, config_entry: config_entries.ConfigEntry) -> None:
        self._config_entry = config_entry

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        errors: dict[str, str] = {}

        if user_input is not None:
            key = _clean_key(user_input.get("ai_api_key"))
            if _key_looks_invalid(key):
                errors["ai_api_key"] = "invalid_key"
            else:
                base = _clean_base(user_input.get("ai_base_url"))
                fx_raw = user_input.get("fx_rates", "")
                fx = _parse_fx_rates(fx_raw) or dict(DEFAULT_FX_RATES)
                return self.async_create_entry(
                    title="",
                    data={
                        "ai_api_key": key,
                        "ai_base_url": base,
                        # v2.7.0: web-search toggle — default ON at the Mistral
                        # endpoint, OFF at foreign endpoints (no web-search tool)
                        "ai_web_search": bool(user_input.get("ai_web_search", _web_search_default(base))),
                        # v2.8.0: base currency + manual reference rates
                        "base_currency": _clean_currency(user_input.get("base_currency"), DEFAULT_BASE_CURRENCY),
                        "fx_rates": fx,
                        # v2.8.1: managed agent id (fallback for tiers without
                        # agent/conversation creation rights)
                        "agent_id": str(user_input.get("agent_id") or "").strip(),
                    },
                )

        current_key = self._config_entry.options.get(
            "ai_api_key",
            self._config_entry.data.get("ai_api_key", ""),
        )
        current_base = self._config_entry.options.get(
            "ai_base_url",
            self._config_entry.data.get("ai_base_url", AI_BASE_URL_DEFAULT),
        )
        current_web = self._config_entry.options.get(
            "ai_web_search",
            self._config_entry.data.get("ai_web_search", _web_search_default(current_base)),
        )
        current_base_cur = _clean_currency(
            self._config_entry.options.get("base_currency")
            or self._config_entry.data.get("base_currency")
            or DEFAULT_BASE_CURRENCY
        )
        current_fx = self._config_entry.options.get(
            "fx_rates", self._config_entry.data.get("fx_rates")
        )
        if not current_fx:
            current_fx = dict(DEFAULT_FX_RATES)
        if isinstance(current_fx, dict):
            current_fx_text = ", ".join(f"{k}={v}" for k, v in sorted(current_fx.items()))
        else:
            current_fx_text = str(current_fx)
        current_agent = str(
            self._config_entry.options.get("agent_id")
            or self._config_entry.data.get("agent_id") or ""
        ).strip()

        return self.async_show_form(
            step_id="init",
            errors=errors,
            data_schema=vol.Schema({
                vol.Optional("ai_api_key", default=current_key): str,
                vol.Optional("ai_base_url", default=current_base): str,
                vol.Optional("ai_web_search", default=bool(current_web)): bool,
                # v2.8.0: base currency (ISO-4217) + editable reference rates
                vol.Optional("base_currency", default=current_base_cur): str,
                vol.Optional("fx_rates", default=current_fx_text): str,
                vol.Optional("agent_id", default=current_agent): str,
            }),
        )
