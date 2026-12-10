export default function Menu() {
  return (
    <div
      style={{
        backgroundColor: "#fcf6ed",
        padding: "clamp(12px, 4vw, 36px)",
      }}
    >
      <img
        src={`${process.env.PUBLIC_URL}/Famous-Chinese-Corner-Menu.png`}
        alt="Famous Chinese Corner Gujarati food menu with prices"
        width={1440}
        height={1920}
        style={{
          display: "block",
          width: "100%",
          maxWidth: "900px",
          height: "auto",
          margin: "0 auto",
        }}
      />
    </div>
  );
}