# FBM Robot: Initial Backtesting Watchlist

The initial FBM backtesting universe is:

| Symbol | Market |
|---|---|
| EURUSD | Forex major |
| GBPUSD | Forex major |
| XAUUSD | Gold |
| USOIL | US crude oil |
| UKOIL | Brent crude oil |

The machine-readable baseline is stored in `config/fbm-backtest.json`.

## Configurable watchlist

The list is a default, not a hard-coded restriction. The FBM engine must
allow the operator to enable or disable symbols and add broker-specific
symbol names or suffix mappings without changing strategy logic.

Examples of broker naming differences include suffixes and prefixes such as
`.m`, `.pro`, or `_cash`. These are examples only. The EA must resolve
and validate the actual symbols available in the connected MT5 terminal
rather than assume a naming convention.

## Backtest controls

- H1 market structure defines trend.
- M15 completed candles confirm the retest.
- Minimum reward-to-risk: 1.5:1.
- Default risk per trade: 1%.
- Maximum two losing trades per day.
- Trading sessions are configurable and interpreted in broker server time.
- Signal-only is the default operating mode. Automated execution remains
  an explicit selectable mode.
- Test each instrument separately and then test the combined watchlist.
- Include spread, commission, slippage, symbol tick value, tick size,
  contract size, volume step and broker trading hours.
- Separate performance reporting by symbol and for the combined portfolio.
- Include trending, ranging and high-volatility periods, followed by
  out-of-sample validation.

## Important implementation status

This document and JSON file record the agreed configuration baseline.
They do not add FBM trading logic to the current EA31337-derived source
and do not mean any backtest has been run. The FBM engine must consume
this configuration before these instruments can be backtested by the robot.
