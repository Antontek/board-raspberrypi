// Raspberry Pi Pico 開發板套件（raspberrypi.pico）：RP2040（Pico／Pico W）與 RP2350（Pico 2／Pico 2 W），使用官方 MicroPython 韌體。
// 程式碼類型、協定（USB 的 raw REPL、上傳）皆使用平台的 MicroPython；本資料夾僅包含開發板設定。
// 積木為平台的共用積木（以及 MicroPython 自動附帶的儀表板、AI 攝影機積木），沒有馬達、感測器等硬體積木；
// 腳位可在程式碼中以 machine 模組控制（說明面板的快速參考）。
// stubs/：程式碼編輯器的智慧提示。複製 O Bricks 的 ATK（同為 rp2 埠的 MicroPython 1.30）韌體盤點產生的型別資料，
// 刪去 O Bricks 積木用的 obricks 模組（螢幕驅動 st7789 與其字型保留）；由網站專案的 npm run build:stubs -- raspberrypi 產生
// 2026-12-30 由 O Bricks 經典開發板套件（obricks.classic）移出，開發板 id 改為 raspberrypi.rp2040、raspberrypi.rp2350。
// 打包：在 O Bricks Board Kit 執行 npm run pack -- <此資料夾的路徑>
import { boardImage, defineBoards } from '@/lib/registry/define'

// 照片來源（Wikimedia Commons 的檔案頁）
const commons = file => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`

// 藍牙：僅 W 版（Pico W、Pico 2 W）有藍牙，且開發板上須執行 MicroPython 範例的藍牙 REPL（ble_uart_repl.py，裝置名稱 mpy-repl）
const BLUETOOTH_NOTE = {
  'zh-hant': '只有 W 版（Pico W、Pico 2 W）有藍牙，且開發板上要先執行 MicroPython 範例的藍牙 REPL（ble_uart_repl.py）',
  'zh-hans': '只有 W 版（Pico W、Pico 2 W）有蓝牙，且开发板上要先运行 MicroPython 示例的蓝牙 REPL（ble_uart_repl.py）',
  en: 'Only the W boards (Pico W, Pico 2 W) have Bluetooth, and the board must run the MicroPython Bluetooth REPL example (ble_uart_repl.py)',
  ja: 'Bluetooth は W 版（Pico W、Pico 2 W）のみで、ボード上で MicroPython の Bluetooth REPL の例（ble_uart_repl.py）を実行しておく必要があります',
}

// 腳位（Pico 與 Pico 2 相同）：值為 MicroPython 的 Pin()、ADC()、I2C()、UART() 編號。
// GP23～GP25、GP29 為板上電源、LED 或無線晶片使用，不列入 gpio；ADC0～ADC2 為 GP26～GP28。
// 匯流排的腳位為 MicroPython rp2 的預設值（I2C(0)：SDA GP8、SCL GP9；I2C(1)：SDA GP6、SCL GP7；UART(0)：TX GP0、RX GP1；UART(1)：TX GP4、RX GP5）
const gpio = [...Array.from({ length: 23 }, (_, i) => i), 26, 27, 28].map(n => [`GP${n}`, String(n)])
const PORTS = {
  gpio,
  analog: [['ADC0', '0'], ['ADC1', '1'], ['ADC2', '2']],
  i2c: [['I2C0', '0'], ['I2C1', '1']],
  uart: [['UART0', '0'], ['UART1', '1']],
}
const PINS = {
  i2c: { 0: { sda: '8', scl: '9' }, 1: { sda: '6', scl: '7' } },
  uart: { 0: { tx: '0', rx: '1' }, 1: { tx: '4', rx: '5' } },
}

const board = ({ id, name, desc, image, imageCredit, chip }) => ({
  id, // 廠商.開發板；專案檔記錄此值，發布後不得變更
  name,
  desc,
  image,
  imageCredit,
  targets: {
    micropython: { stubs: ['raspberrypi-rp2'] }, // 平台的 MicroPython（程式碼類型、協定、說明皆使用預設值），加上智慧提示
  },
  chip,
  transports: ['serial', 'bluetooth'],
  bluetoothNote: BLUETOOTH_NOTE,
  ports: PORTS,
  pins: PINS,
})

export default defineBoards({
  name: 'Raspberry Pi Pico',
  order: 40, // 新建專案時的卡片順序，數值小者在前
  // 智慧提示的型別資料（RP2040、RP2350 共用；藍牙、網路模組只有 W 版的韌體有）
  stubs: [{ id: 'raspberrypi-rp2', load: () => import('./stubs/rp2.json') }],

  boards: [
    board({
      id: 'raspberrypi.rp2040',
      name: 'RP2040',
      desc: 'Raspberry Pi Pico / Pico W',
      image: boardImage(new URL('./images/rp2040.jpg', import.meta.url)),
      imageCredit: { author: 'Phiarc', license: 'CC BY-SA 4.0', url: commons('Raspberry Pi Pico oblique.jpg') },
      chip: /\bRP2040\b/i,
    }),
    board({
      id: 'raspberrypi.rp2350',
      name: 'RP2350',
      desc: 'Raspberry Pi Pico 2 / Pico 2 W',
      image: boardImage(new URL('./images/rp2350.jpg', import.meta.url)),
      imageCredit: { author: 'Suyash Dwivedi', license: 'CC BY-SA 4.0', url: commons('Raspberry PI Pico 2 (1).jpg') },
      chip: /\bRP2350\b/i,
    }),
  ],
})
