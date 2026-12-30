// Corrected card summaries.
//
// Opinly's list and RSS endpoints return a separate summary for each post, not
// the meta description, and its editing API cannot change that summary. These
// posts were corrected on 2026-12-30 but their summaries still make old, false
// app claims, so cards and the RSS feed use the text below instead. Remove an
// entry once its summary is fixed in the Opinly dashboard.
export const SUMMARY_OVERRIDES = new Map(Object.entries({
  'speed-camera-apps-for-canadian-drivers-what-drivesights-336000-alert-database-actually-covers':
    "What a speed camera app can and can't warn you about in Canada, where DriveSight gets its camera and police data, and what changed when Ontario banned speed cameras.",
  'que-graba-tu-movil-con-la-deteccion-de-colisiones-por-ia':
    'Descubre cómo una app de dashcam guarda los segundos previos al impacto, qué hace DriveSight y qué hacer después. Guía práctica para conductores.',
  'what-triggers-a-drivesight-police-alert-and-how-to-respond':
    "A DriveSight police alert comes from other drivers' reports or live aircraft positions. Here is how to spend the next ten seconds calmly and safely.",
  'velocimetro-en-vivo-y-registro-de-viajes-dashcam-android':
    'El velocímetro en vivo y el registro de viajes GPS de DriveSight, la dashcam app para Android: cómo revisar tus recorridos y qué datos obtienes.',
  'chuva-forte-e-alagamento-alertas-do-drivesight-no-brasil':
    'Chuva forte e alagamento fecham rodovias no Brasil todos os anos. Veja o que os avisos do INMET no DriveSight mostram e o que eles não conseguem prever.',
  'alerta-de-colisao-falso-em-lombada-e-buraco-veja-o-ajuste':
    'O app de dashcam avisa colisão em lombada e buraco? Veja por que o acelerômetro se confunde e o que ajustar no suporte, no cabo e na posição do celular.',
  'google-maps-dropped-audio-speed-camera-warnings-heres-what-canadian-drivers-should-use-instead':
    'Drivers in Canada have reported Google Maps going quiet near speed cameras. Here is what to check, and how Waze, TomTom AmiGo and DriveSight compare.',
  'cuantas-horas-de-video-guarda-tu-telefono-dashcam':
    'Calcula cuántas horas de video conserva tu teléfono-dashcam antes de que el bucle borre lo antiguo y cómo los clips bloqueados acortan esa ventana.',
}));

export function withSummaries(items) {
  if (!Array.isArray(items)) return items;
  return items.map((item) => {
    const description = SUMMARY_OVERRIDES.get(item?.slug);
    return description ? { ...item, description } : item;
  });
}
