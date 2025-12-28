import { QRCodeSVG } from "qrcode.react"
import { GENERATE_DATA } from "../../../constants"

const GenerateHistory = () => {
  const data = JSON.parse(localStorage.getItem(GENERATE_DATA) || "[]")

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
        <p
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
        </p>
      ))}
    </div>
  )
}

export default GenerateHistory
