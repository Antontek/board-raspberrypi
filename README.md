# Raspberry Pi Pico（raspberrypi.pico）

O Bricks 網站的開發板套件：使用官方 MicroPython 韌體的 Raspberry Pi Pico 系列。

| 開發板 | id | 開發板型號 | 程式語言 |
|---|---|---|---|
| RP2040 | `raspberrypi.rp2040` | Raspberry Pi Pico / Pico W | MicroPython |
| RP2350 | `raspberrypi.rp2350` | Raspberry Pi Pico 2 / Pico 2 W | MicroPython |

2026-12-30 由 O Bricks 經典開發板套件（`obricks.classic`）移出。使用 O Bricks 韌體的開發板改由 ATK 套件（`atk.classic`）提供。

## 內容

- `index.js`：開發板設定（`defineBoards`）。程式碼類型、協定（USB 的 raw REPL、上傳）、說明皆使用平台的 MicroPython，本套件沒有自己的積木包、協定與範例
- `images/`：開發板照片（Wikimedia Commons，作者與授權寫在 `index.js` 的 `imageCredit`）
- `stubs/`：程式碼編輯器的智慧提示（`rp2.json`）。複製 O Bricks 的 ATK（同為 rp2 埠的 MicroPython 1.30）韌體盤點產生的型別資料，刪去 O Bricks 積木用的 `obricks` 模組（螢幕驅動 `st7789` 與其字型 `vga1_*` 保留，供自行加裝 ST7789 螢幕時使用）；由網站專案的 `npm run build:stubs -- raspberrypi` 產生，ATK 的型別資料更新後須再執行一次。來源與授權見 `stubs/NOTICE.md`

## 使用方式

1. 依 Raspberry Pi 官方說明，將 MicroPython 韌體（`.uf2`）燒錄到開發板。
2. 以 USB 連線。積木為平台的共用積木（事件、控制、運算、變數、自製積木、輸出到主控台），以及 MicroPython 自動附帶的儀表板、AI 攝影機積木；腳位可在程式碼中以 `machine` 模組控制。
3. 藍牙：僅 W 版（Pico W、Pico 2 W）有藍牙，且開發板上須先執行 MicroPython 範例的藍牙 REPL（`ble_uart_repl.py`，裝置名稱 `mpy-repl`）。

## 埠與腳位

供擴充功能使用（見平台的 `blockly/ports.js`）。值為 MicroPython 的 `Pin()`、`ADC()`、`I2C()`、`UART()` 編號：

| 種類 | 埠 | 腳位 |
|---|---|---|
| `gpio` | GP0～GP22、GP26～GP28 | GP23～GP25、GP29 為板上電源、LED 或無線晶片使用，不列入 |
| `analog` | ADC0～ADC2 | GP26～GP28 |
| `i2c` | I2C0、I2C1 | I2C0：SDA GP8、SCL GP9；I2C1：SDA GP6、SCL GP7（MicroPython 的預設值） |
| `uart` | UART0、UART1 | UART0：TX GP0、RX GP1；UART1：TX GP4、RX GP5 |

## 打包

在 O Bricks Board Kit 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
```

產生 `dist/raspberrypi.pico-<版本>.zip`。每次發布須遞增 `board.json` 的 `version`。開發板 id 記錄在使用者的專案檔中，發布後不得變更。
