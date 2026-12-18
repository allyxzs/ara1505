# ARA 1505 · Landlord Ledger

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1505 Landlord Ledger demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1505 logo" width="96" align="left">

**El mapa de alquileres, atrasos, reparaciones y avisos del pequeño arrendador — en un solo libro local.**

ARA 1505 recibe tus unidades con alquiler, monto pagado, reparaciones (con urgencia) y plazos de aviso, y devuelve alquiler esperado vs. recibido, atrasos, costos de reparación, caja neta, tasa de cobro y alertas por unidad. Todo se ejecuta en tu máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar de Node 22+).

<br clear="left">

![ARA 1505 interface](assets/print.png)

## Qué hace

- **Mapa por unidad** — estado pagado / parcial / no pagado, saldo y costo de reparación de cada unidad.
- **Totales del mes** — esperado, recibido, atrasos, reparaciones, reparaciones urgentes y caja neta.
- **Alertas de atención** — cobro por debajo del 90%, reparaciones urgentes, avisos en hasta 30 días, reparaciones sobre la mitad de lo recibido.
- **Página trilingüe** — interfaz completa en inglés (predeterminado), portugués y español, con selector EN/PT/ES visible y preferencia guardada en `localStorage`. El héroe es la regla violeta del mapa de alquileres; edita el JSON y vuelve a ejecutar al instante.

![Gráfico generado por el propio agente desde la demo](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1505 demo
{
  "expectedRent": 6400,
  "receivedRent": 4850,
  "arrears": 1550,
  "repairCosts": 1020,
  "urgentRepairs": 240,
  "netCash": 3830,
  "collectionRate": 75.78,
  "unitCount": 4,
  "paidUnits": 2,
  "noticesSoon": 1,
  "flags": [
    "arrears_high",
    "urgent_repairs",
    "notice_soon"
  ],
  "rows": [
    {
      "unit": "Apt 101",
      "status": "paid",
      "rent": 1850,
      "paid": 1850,
      "balance": 0,
      "repairs": 0
    },
    {
      "unit": "Apt 102",
      "status": "partial",
      "rent": 1200,
      "paid": 600,
      "balance": 600,
      "repairs": 240
    },
    {
      "unit": "House B",
      "status": "paid",
      "rent": 2400,
      "paid": 2400,
      "balance": 0,
      "repairs": 780
    },
    {
      "unit": "Studio C",
      "status": "unpaid",
      "rent": 950,
      "paid": 0,
      "balance": 950,
      "repairs": 0
    }
  ]
}
```

## Cómo ejecutar

```console
./bin/ara1505 demo                     # demo offline determinista (datos ficticios)
./bin/ara1505 ledger exemplo/ledger.json       # analiza tu propio archivo JSON
./bin/ara1505 grafico assets/grafico.svg
./bin/ara1505 serve                    # http://127.0.0.1:15050
make check                           # pruebas + diff del gráfico + demo + ejemplo
```
Requiere Node 22+ (native type stripping). Cero dependencias — solo biblioteca estándar.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1505","porta":15050}`
- `GET /api/demo` → el resultado de la demo determinista en JSON
- `POST /api/ledger` → envía el mismo formato JSON de `exemplo/ledger.json` y recibe el análisis

## Pruebas

`make check` ejecuta la suite completa en una copia limpia: cálculos del
núcleo, validación, demo determinista, diff byte a byte del gráfico, el
archivo de ejemplo y las comprobaciones trilingües (mismo conjunto de claves
i18n en EN/PT/ES, selector visible, preferencia guardada, tres README enlazados).

## Privacidad

Todo se ejecuta en tu máquina. El servidor escucha solo en
`127.0.0.1:15050`; no hay cuenta, telemetría, CDN ni llamadas de red externa.
Tus números nunca salen de la computadora.

## Límites honestos

**Aviso honesto: esta es una herramienta educativa de planificación, no es asesoramiento legal y no sustituye a un abogado, contador u organismo oficial.** No calcula multas, intereses, índices de ajuste ni impuestos, y no envía avisos ni cobros. Las reglas de alquiler varían según contrato y jurisdicción — confirma plazos y procedimientos con un profesional cualificado.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
