import { QRCodeSVG } from "qrcode.react"
import { SCAN_DATA } from "../../../constants"

const ScanHistory = () => {
  const data = JSON.parse(localStorage.getItem(SCAN_DATA) || "[]")

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 50,
        marginTop: 50,
        paddingLeft: 20,
      }}
    >
      {data.map((text) => (
        <a
          href={text}
          key={text}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "lightseagreen",
          }}
        >
          <QRCodeSVG value={text} size={80} />
          {text}
        </a>
      ))}
    </div>
  )
}

export default ScanHistory
