module.exports = (req, res) => {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Нурлисович;Нурислам;;;",
    "FN:Нурислам Нурлисович",
    "TEL;TYPE=CELL,VOICE:+996220233693",
    "URL:https://www.instagram.com/onetap_kg",
    "URL:https://t.me/shaqirovvv",
    "NOTE:WhatsApp https://wa.me/996220233693",
    "END:VCARD",
    ""
  ].join("\r\n");
  res.setHeader("Content-Type", "text/vcard; charset=utf-8");
  res.setHeader("Content-Disposition", 'inline; filename="ONETAP.vcf"');
  res.status(200).send(card);
};
