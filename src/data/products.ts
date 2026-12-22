import type { Product } from './types'

/**
 * CENTRAL PRODUCT CATALOGUE
 * -------------------------
 * Add, edit or remove printers here – every page reads from this file.
 *
 * All values were taken from official Kyocera Document Solutions web pages and
 * datasheets (see `sources` for each product). Nothing was estimated.
 * Where a value could not be verified it was left out and recorded in `omitted`.
 * Last verified: 20 December 2026.
 */

const SG = 'https://www.kyoceradocumentsolutions.com/sg/en/products/mfp'
const US = 'https://www.kyoceradocumentsolutions.us/en/products/mfp'
const EU = 'https://www.kyoceradocumentsolutions.eu/en/products/mfp'

export const products: Product[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'ecosys-m2640idw',
    name: 'KYOCERA ECOSYS M2640idw',
    model: 'ECOSYS M2640idw',
    series: 'ECOSYS',
    colour: 'Monochrome',
    category: 'A4 monochrome desktop MFP',
    shortDescription:
      'A compact black-and-white desktop multifunction printer with a 4.3-inch colour touch screen, built-in wireless and fax.',
    overview:
      'The ECOSYS M2640idw is a compact A4 monochrome multifunction printer for desktop and small-office use. It prints, copies, scans and faxes, is controlled from a 4.3-inch colour touch screen, includes built-in Wi-Fi and Wi-Fi Direct, and supports Kyocera’s HyPAS platform for business-specific applications. Kyocera’s ECOSYS design uses long-life components to keep running costs low.',
    highlights: [
      { label: 'Print speed', value: 'Up to 40 ppm (A4)' },
      { label: 'Paper capacity', value: '350 sheets std · 850 max' },
      { label: 'Functions', value: 'Print · Copy · Scan · Fax' },
    ],
    keyFeatures: [
      'Compact desktop design that can be installed wherever it is needed',
      'Long-life ECOSYS design for low running costs, with toner as the main consumable',
      '4.3-inch colour touch screen with a tablet-style home screen',
      'Standard Wi-Fi and Wi-Fi Direct, plus AirPrint and Mopria mobile printing',
      'Standard 50-sheet one-pass duplex-scanning document processor',
      'HyPAS-capable for customised business applications',
    ],
    standardFeatures: [
      'Print, copy, colour scan and fax in one device',
      'Automatic duplex (two-sided) printing',
      '50-sheet one-pass duplex-scanning document processor',
      'Wi-Fi, Wi-Fi Direct, Gigabit Ethernet and USB',
      'Scan to e-mail, SMB folder, FTP and USB',
      'AirPrint and Mopria support',
    ],
    optionalAccessories: [
      'TK-1172 black toner kit (7,200-page yield, ISO/IEC 19752)',
      'PF-1100 250-sheet paper feeder (up to two)',
      'Card Authentication Kit (B) for proximity card readers',
      'SD-144-1GB (DDR3) 1 GB memory module',
      'SDHC 16 GB and 32 GB storage cards',
      'Copier cabinet stand',
      'UG-33 ThinPrint support',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A4 monochrome multifunctional printer (up to 8.5" x 14")' },
          { label: 'Functions', value: 'Print, copy, scan, fax' },
          { label: 'Technology', value: 'Semiconductor laser, KYOCERA ECOSYS, HyPAS-capable' },
          { label: 'Processor', value: 'Cortex-A9, 800 MHz' },
          { label: 'Memory', value: '512 MB standard, expandable to 1,536 MB' },
          { label: 'Control panel', value: '4.3-inch colour touch screen' },
          { label: 'Warm-up time', value: '20 seconds or less' },
          { label: 'First print time', value: '6.4 seconds or less (monochrome)' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: 'Up to 40 ppm, monochrome' },
          { label: 'Print resolution', value: '600 x 600 dpi, Fast 1200, Fine 1200' },
          { label: 'Duplex printing', value: 'Standard; A5R to A4/Legal, 60–163 g/m²' },
          { label: 'Mobile printing', value: 'AirPrint, Mopria, Wi-Fi Direct' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Copy resolution', value: '600 x 600 dpi' },
          { label: 'Zoom', value: '25–400% (1% steps)' },
          { label: 'Continuous copy', value: '1–999 copies' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Document processor', value: '50 sheets, one-pass duplex scanning (standard)' },
          { label: 'Scan speed, simplex (A4, 300 dpi)', value: '40 ipm monochrome / 23 ipm colour' },
          { label: 'Scan speed, duplex (A4, 300 dpi)', value: '32 ipm monochrome / 16 ipm colour' },
          { label: 'Scan destinations', value: 'SMB folder, e-mail, FTP, USB, WSD, TWAIN/WIA' },
          { label: 'File formats', value: 'PDF, PDF/A-1, TIFF, JPEG, XPS' },
        ],
      },
      {
        title: 'Fax',
        rows: [{ label: 'Fax', value: 'G3, 33.6 kbps modem' }],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Standard input', value: '250-sheet cassette + 100-sheet multipurpose tray' },
          { label: 'Maximum input', value: '850 sheets (with two optional 250-sheet PF-1100 feeders)' },
          { label: 'Cassette paper size', value: 'A6R to A4 / Legal' },
          { label: 'Multipurpose tray size', value: '70 x 148 mm to A4 / Legal' },
          { label: 'Paper weight', value: 'Cassette 60–163 g/m²; multipurpose tray 60–220 g/m²' },
          { label: 'Output capacity', value: '150 sheets, face down' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Interfaces', value: 'USB 2.0 Hi-Speed, Ethernet 10/100/1000BASE-T, USB host' },
          { label: 'Wireless', value: 'Wi-Fi (802.11 b/g/n) and Wi-Fi Direct built in' },
          { label: 'Operating systems', value: 'Windows, macOS 10.5 or later, Linux' },
        ],
      },
      {
        title: 'Physical & power',
        rows: [
          { label: 'Dimensions (W x D x H)', value: '475 x 412 x 437 mm' },
          { label: 'Weight', value: 'Approx. 19.0 kg' },
          { label: 'Power, copy/print', value: '661 W' },
        ],
      },
    ],
    image: `${SG}/ecosys-m2640idw/assets/images/ecosys-m2640idw.jpg`,
    imageAlt: 'KYOCERA ECOSYS M2640idw black-and-white desktop multifunction printer',
    imageSourceUrl: `${SG}/ecosys-m2640idw/`,
    sourceUrl: `${SG}/ecosys-m2640idw/`,
    sources: [
      { label: 'Kyocera Singapore – overview', url: `${SG}/ecosys-m2640idw/` },
      { label: 'Kyocera Singapore – specifications', url: `${SG}/ecosys-m2640idw/spec.html` },
      { label: 'Kyocera USA – product page', url: `${US}/ECOSYSM2640IDW.html` },
      { label: 'Kyocera Canada – options', url: 'https://www.kyoceradocumentsolutions.ca/en/products/mfp/ECOSYSM2640IDW.html' },
    ],
    omitted: ['Duty cycle (not published on the pages consulted).'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ecosys-m3040idn',
    name: 'KYOCERA ECOSYS M3040idn',
    model: 'ECOSYS M3040idn',
    series: 'ECOSYS',
    colour: 'Monochrome',
    category: 'A4 monochrome workgroup MFP',
    shortDescription:
      'A flexible A4 monochrome MFP for workgroups, with a 7-inch colour touch panel, duplex printing and colour scanning.',
    overview:
      'The ECOSYS M3040idn is an A4 monochrome multifunction printer for workgroups and small to mid-sized businesses. It prints and copies at up to 40 pages per minute, scans in colour, and is operated from a tiltable 7-inch full-colour touch panel. It is HyPAS-capable, supports mobile printing including AirPrint, and uses long-life ECOSYS components to keep running costs low. This model does not include fax.',
    highlights: [
      { label: 'Print speed', value: 'Up to 40 ppm (A4)' },
      { label: 'Control panel', value: '7-inch colour touch panel' },
      { label: 'Functions', value: 'Print · Copy · Colour scan' },
    ],
    keyFeatures: [
      'Up to 40 A4 pages per minute',
      '7-inch full-colour touch panel, tiltable in three steps',
      'Double-sided print, copy and colour scan',
      '75-sheet reversing document processor that also supports A6 originals',
      'HyPAS solution platform for customisation',
      'Long-life components for lower running costs',
    ],
    standardFeatures: [
      'Print, copy and colour scan',
      'Automatic duplex printing',
      '75-sheet reversing document processor',
      'Gigabit Ethernet and USB 2.0 Hi-Speed',
      'AirPrint, IPP, e-mail printing and WSD print',
      'Secure and private print, toner save mode',
      'Scan to e-mail, FTP, SMB and USB',
    ],
    optionalAccessories: [
      'PF-320 paper feeder (500 sheets each, up to four)',
      'MDDR3-1GB memory upgrade',
      'HD-6 (32 GB) and HD-7 (128 GB) SSD drives',
      'Data Security Kit (E)',
      'UG-33 ThinPrint support',
      'USB IC card reader with Card Authentication Kit (B) and IC card reader holder 10',
      'IB-50 Gigabit Ethernet and IB-51 wireless LAN (802.11b/g/n)',
      'CB-360 cabinet',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A4 monochrome multifunctional printer' },
          { label: 'Functions', value: 'Print, copy, colour scan (fax not available on this model)' },
          { label: 'Technology', value: 'KYOCERA ECOSYS laser, HyPAS solution platform' },
          { label: 'Memory', value: '1,024 MB standard, expandable to 2,048 MB' },
          { label: 'Control panel', value: '7-inch full-colour touch panel, tilt 0 / 10 / 20°' },
          { label: 'Duty cycle', value: 'Maximum 150,000 pages per month' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: 'Up to 40 ppm' },
          { label: 'Print resolution', value: '1,200 dpi quality (1,800 x 600 dpi)' },
          { label: 'Duplex printing', value: 'Standard; A4, A5, B5, Letter, Legal, 60–120 g/m²' },
          { label: 'Printer languages', value: 'PRESCRIBE IIe, PCL 6, KPDL 3 (PostScript 3 compatible), PDF and XPS direct print' },
          { label: 'Print features', value: 'AirPrint, IPP, e-mail printing, WSD print, secure printing, private print, toner save mode' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Copy resolution', value: '600 x 600 dpi, 256 grey levels' },
          { label: 'Maximum original', value: 'A4 / Legal' },
          { label: 'Zoom', value: '25–400%' },
          { label: 'Continuous copy', value: '1–999 copies' },
          { label: 'Copy features', value: '2-in-1, 4-in-1, ID-card copy, automatic duplex copy' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Document processor', value: '75-sheet reversing; 50–120 g/m²; supports A6 originals' },
          { label: 'Scan speed (A4, 300 dpi)', value: '40 ipm monochrome; 30 ipm colour' },
          { label: 'Scan resolution', value: '600, 400, 300, 200 dpi (256 grey levels)' },
          { label: 'Maximum scan size', value: 'A4 / Legal' },
          { label: 'Scan destinations', value: 'E-mail, FTP, SMB, USB host, network TWAIN, WSD' },
          { label: 'File formats', value: 'PDF (high-compression, encrypted, PDF/A), JPEG, TIFF, XPS' },
        ],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Standard input', value: '500-sheet cassette + 100-sheet multipurpose tray' },
          { label: 'Maximum input', value: '2,600 sheets with options' },
          { label: 'Cassette paper size', value: 'A4, A5, B5, Letter, Legal, custom; 60–120 g/m²' },
          { label: 'Multipurpose tray', value: 'A4, A5, A6, B5, Letter, Legal, custom; 60–220 g/m²' },
          { label: 'Output capacity', value: '250 sheets, face down' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Interfaces', value: 'USB 2.0 Hi-Speed, 2 x USB 2.0 host, Gigabit Ethernet' },
          { label: 'Expansion slots', value: 'Slot for optional internal interface or SSD; slot for optional SD/SDHC card' },
          { label: 'Wireless', value: 'Optional IB-51 wireless LAN (802.11b/g/n)' },
        ],
      },
      {
        title: 'Physical',
        rows: [
          { label: 'Dimensions (W x D x H)', value: '475 x 455 x 575 mm' },
          { label: 'Weight', value: 'Approx. 22 kg' },
        ],
      },
    ],
  image: '/image1.jpg',
imageAlt: 'KYOCERA ECOSYS M3040idn black-and-white multifunction printer',
imageSourceUrl: null,
sourceUrl: 'https://www.printerbase.co.uk/media/pdf/kyocera-ecosys-m3040idn.pdf',
sources: [
  { label: 'Kyocera UK datasheet – ECOSYS M3040idn', url: 'https://www.printerbase.co.uk/media/pdf/kyocera-ecosys-m3040idn.pdf' },
  { label: 'Kyocera Mexico – product page', url: 'https://mx.kyoceradocumentsolutions.com/es/products-services/hardware/a4/ecosys-m3040idn.html' },
],
omitted: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ecosys-m3145idn',
    name: 'KYOCERA ECOSYS M3145idn',
    model: 'ECOSYS M3145idn',
    series: 'ECOSYS',
    colour: 'Monochrome',
    category: 'A4 monochrome workgroup MFP',
    shortDescription:
      'A fast 45 ppm A4 monochrome MFP with a 7-inch colour touch panel, duplex printing and up to 2,600 sheets of paper capacity.',
    overview:
      'The ECOSYS M3145idn is an A4 monochrome multifunction printer built for busy workgroups. It prints at up to 45 pages per minute, copies and scans in colour, and is operated from a tiltable 7-inch colour touch screen. With a 75-sheet reversible duplex document processor, standard duplex printing, HyPAS support and paper capacity that grows to 2,600 sheets, it is designed to keep demanding office workflows moving. Fax is not included on this model.',
    highlights: [
      { label: 'Print speed', value: 'Up to 45 ppm (A4)' },
      { label: 'Paper capacity', value: '600 sheets std · 2,600 max' },
      { label: 'Functions', value: 'Print · Copy · Colour scan' },
    ],
    keyFeatures: [
      'Up to 45 pages per minute in A4',
      '7-inch colour touch screen, tilt-adjustable, with speaker for job notifications',
      'HyPAS solution platform for customised workflows',
      '75-sheet reversible duplex document processor',
      'Paper capacity expandable to 2,600 sheets',
      'Long-life ECOSYS components, with drum and developer warranty of 3 years or 300,000 pages',
    ],
    standardFeatures: [
      'Print, copy and colour scan',
      'Automatic duplex printing (22.5 ppm in A4)',
      '1 GB RAM',
      'Gigabit Ethernet and USB 2.0 Hi-Speed',
      'KYOCERA Mobile Print, AirPrint and Mopria',
      'Scan to e-mail, FTP, SMB, USB, TWAIN and WSD',
      'ID-card copy, 2-in-1 and 4-in-1 copy, blank-page removal',
    ],
    optionalAccessories: [
      'PF-3110 paper deck (500 sheets each, up to four)',
      'Scan Extension Kit (A) for searchable PDF and MS Office formats',
      'Data Security Kit (E)',
      'HD-6 (32 GB) and HD-7 (128 GB) SSD',
      'Memory upgrade',
      'UG-33 ThinPrint support',
      'USB IC card reader with Card Authentication Kit (B); IC card reader support 10',
      'IB-36 wireless card with Wi-Fi Direct; IB-51 Wi-Fi card; IB-50 Gigabit Ethernet card',
      'CB-360W and CB-365W wooden stands',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A4 monochrome multifunctional printer' },
          { label: 'Functions', value: 'Print, copy, colour scan (fax not included)' },
          { label: 'Technology', value: 'KYOCERA ECOSYS laser, HyPAS solution platform' },
          { label: 'Memory', value: '1 GB RAM standard; up to 3 GB RAM plus 128 GB SSD' },
          { label: 'Control panel', value: '7-inch colour touch screen, tilt-adjustable' },
          { label: 'Warm-up time', value: 'About 21 seconds or less' },
          { label: 'First print / copy time', value: 'About 5.9 seconds or less / about 7 seconds or less' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: 'Up to 45 ppm' },
          { label: 'Duplex print speed (A4)', value: '22.5 ppm' },
          { label: 'Print resolution', value: '1,200 x 1,200 dpi' },
          { label: 'Printer languages', value: 'PCL 6 (5c/XL), PostScript 3 (KPDL 3), direct PDF, XPS, TIFF and JPEG printing' },
          { label: 'Mobile printing', value: 'KYOCERA Mobile Print, AirPrint, Mopria, Wi-Fi Direct (optional)' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Copy resolution', value: '600 x 600 dpi' },
          { label: 'Zoom', value: '25–400%' },
          { label: 'Continuous copy', value: '1–999 copies' },
          { label: 'Copy features', value: 'Electronic sort, ID-card copy, 2-in-1, 4-in-1, automatic tray switching, blank-page removal' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Document processor', value: '75 originals, reversible duplex; 50–120 g/m²' },
          { label: 'Scan speed, simplex (A4, 300 dpi)', value: '60 ipm monochrome / 40 ipm colour' },
          { label: 'Scan speed, duplex (A4, 300 dpi)', value: '26 ipm monochrome / 17 ipm colour' },
          { label: 'Scan resolution', value: '600, 400, 300, 200 dpi; 256 grey levels' },
          { label: 'Scan destinations', value: 'E-mail, FTP, SMB, USB, TWAIN (network and USB), WSD, WIA' },
          { label: 'File formats', value: 'TIFF, PDF, PDF/A, high-compression PDF, encrypted PDF, JPEG, XPS, Open XPS' },
        ],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Standard input', value: '500-sheet universal cassette + 100-sheet multipurpose tray' },
          { label: 'Maximum input', value: '2,600 sheets with options' },
          { label: 'Cassette', value: '60–120 g/m²; A4, A5, A6, B5, B6, Letter, Legal, Folio, custom' },
          { label: 'Multipurpose tray', value: '60–220 g/m²; A4, A5, A6, B5, B6, Letter, Legal, Folio, custom' },
          { label: 'Duplex', value: 'Standard; A4, A5, B5, Letter, Legal; 60–120 g/m²' },
          { label: 'Output capacity', value: '250 sheets, face down' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Interfaces', value: 'USB 2.0 Hi-Speed, 2 x USB 2.0 host, Gigabit Ethernet (10/100/1000BASE-T, IPv4, IPv6, IPsec)' },
          { label: 'Wireless', value: 'Optional Wi-Fi (802.11 b/g/n)' },
          { label: 'Expansion', value: '1 eKUIO slot for an optional internal print server or SD card' },
        ],
      },
      {
        title: 'Physical',
        rows: [
          { label: 'Dimensions (W x D x H)', value: '475 x 476 x 575 mm' },
          { label: 'Weight', value: 'About 22.5 kg' },
        ],
      },
    ],
  image: '/image2.jpg',
imageAlt: 'KYOCERA ECOSYS M3040idn black-and-white multifunction printer',
imageSourceUrl: null,
sourceUrl: 'https://www.printerbase.co.uk/media/pdf/kyocera-ecosys-m3040idn.pdf',
sources: [
  { label: 'Kyocera UK datasheet – ECOSYS M3040idn', url: 'https://www.printerbase.co.uk/media/pdf/kyocera-ecosys-m3040idn.pdf' },
  { label: 'Kyocera Mexico – product page', url: 'https://mx.kyoceradocumentsolutions.com/es/products-services/hardware/a4/ecosys-m3040idn.html' },
],
omitted: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-mz4000i',
    name: 'KYOCERA TASKalfa MZ4000i',
    model: 'TASKalfa MZ4000i',
    series: 'TASKalfa',
    colour: 'Monochrome',
    category: 'A3 monochrome MFP',
    shortDescription:
      'An A3-capable monochrome MFP for small to medium offices, with 40 ppm A4 output and a 10.1-inch touch screen.',
    overview:
      'The TASKalfa MZ4000i is a monochrome A4/A3 multifunction printer designed for small to medium-sized offices and workgroups. It delivers up to 40 pages per minute in A4 and 1,200 x 1,200 dpi print quality, with a 10.1-inch colour touch screen, standard 4 GB RAM and 32 GB SSD, and paper capacity that can grow to 4,100 sheets. Security is built in from the ground up, and the HyPAS platform allows customisation for specific workflows.',
    highlights: [
      { label: 'Print speed', value: '40 ppm A4 · 21 ppm A3' },
      { label: 'Paper capacity', value: '1,100 sheets std · 4,100 max' },
      { label: 'Scan speed', value: 'Up to 200 ipm' },
    ],
    keyFeatures: [
      'Up to 40 ppm in A4 and 21 ppm in A3',
      'Sharp text and fine lines at 1,200 x 1,200 dpi',
      '10.1-inch colour touch screen with gesture-based operation',
      'Standard 4 GB RAM and 32 GB SSD; optional 320 GB or 1 TB hard drive',
      'Paper capacity up to 4,100 sheets',
      'Long-life components, HyPAS platform and enhanced security',
    ],
    standardFeatures: [
      'Print, copy and scan in A4/A3',
      'Standard automatic duplex printing (A5R to A3)',
      '100-sheet multipurpose tray and two 500-sheet cassettes',
      '300-sheet standard output capacity',
      'Scan to e-mail, FTP, SMB, USB host and box; TWAIN, WIA and WSD',
      'Zoom 25–400%, up to 9,999 copies',
    ],
    optionalAccessories: [
      'DP-7170 dual-scan document processor (320 sheets)',
      'DT-730(B) document tray',
      'NK-7130 numeric keypad',
      'PF-791 paper feeder (2 x 500 sheets, A5R–A3)',
      'PF-810 paper feeder (2 x 1,500 sheets, A4/B5/Letter)',
      'IB-50 Gigabit Ethernet interface',
      'IB-51 wireless LAN interface (802.11b/g/n)',
      'Fax System 12 and Internet Fax Kit',
      '320 GB or 1 TB hard drive',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'Monochrome multifunctional, A3 format' },
          { label: 'Processor', value: 'ARM A53, 1.6 GHz' },
          { label: 'Memory / storage', value: '4 GB RAM, 32 GB SSD (optional 320 GB or 1 TB HDD)' },
          { label: 'Control panel', value: '10.1-inch colour touch screen' },
          { label: 'Warm-up time', value: 'About 18 seconds from power on' },
          { label: 'Power consumption', value: '600 W printing, 100 W standby, 1.0 W or less energy saving' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed', value: 'Up to 40 ppm (A4), 21 ppm (A3)' },
          { label: 'Print resolution', value: '1,200 x 1,200 dpi' },
          { label: 'Duplex printing', value: 'Standard; A5R to A3; 60–160 g/m²' },
          { label: 'Fonts', value: '93 PCL outline fonts, 93 KPDL 3 fonts, 8 Windows fonts, 1 bitmap font, barcode fonts' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Maximum original size', value: 'A3 / Ledger' },
          { label: 'Zoom', value: '25–400% in 1% steps' },
          { label: 'Continuous copy', value: 'Up to 9,999 copies' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Scan speed (300 dpi, A4, duplex)', value: '200 ipm with DP-7160/7170; 48 ipm with DP-7150; 16 ipm with DP-7140' },
          { label: 'Scan resolution', value: 'Up to 600 x 600 dpi' },
          { label: 'Maximum scan size', value: 'A3 / Ledger; banner up to 1,900 mm' },
          { label: 'Scan destinations', value: 'E-mail, FTP, SMB, USB host, box; TWAIN, WIA, WSD' },
          { label: 'File formats', value: 'TIFF, PDF, PDF/A variants, JPEG, Open XPS, encrypted and high-compression PDF' },
        ],
      },
      {
        title: 'Fax (optional)',
        rows: [{ label: 'Fax', value: 'Super G3, up to 33.6 kbps, with optional Fax System 12 and Internet Fax Kit' }],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Paper input', value: '100-sheet multipurpose tray (45–256 g/m²) + 2 x 500-sheet cassettes (60–163 g/m²)' },
          { label: 'Maximum input', value: '4,100 sheets (A4) with options' },
          { label: 'Output capacity', value: '250 sheets face down + 50 on job separator tray (300 standard); up to 3,200 with options' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Network', value: 'Optional IB-50 Gigabit Ethernet and IB-51 wireless LAN (802.11b/g/n)' },
          { label: 'Operating systems', value: 'Current Windows, macOS X 10.5 or later; Unix and Linux on request' },
        ],
      },
    ],
    image:
      'https://www.kyoceradocumentsolutions.eu/adobe/dynamicmedia/deliver/dm-aid--ac31fa7e-596d-4b44-bd01-bd4642f35648/square-main-photo-mfp-mz4000i-540x540.png?preferwebp=true&width=540&quality=86',
    imageAlt: 'KYOCERA TASKalfa MZ4000i A3 monochrome multifunction printer',
    imageSourceUrl: `${EU}/TASKALFAMZ4000I.html`,
    sourceUrl: `${EU}/TASKALFAMZ4000I.html`,
    sources: [
      { label: 'Kyocera Europe – product page', url: `${EU}/TASKALFAMZ4000I.html` },
      { label: 'Kyocera Canada – product page', url: 'https://www.kyoceradocumentsolutions.ca/en/products/mfp/TASKALFAMZ4000I.html' },
      { label: 'Kyocera USA – product page', url: `${US}/TASKALFAMZ4000I.html` },
      { label: 'Kyocera datasheet – TASKalfa MZ4000i (PDF copy, options)', url: 'https://cdn.shopify.com/s/files/1/0550/2546/7597/files/TASKalfa_MZ4000i_datasheet.pdf' },
    ],
    omitted: ['Interfaces list, duty cycle, dimensions and weight (not published on the pages consulted).'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-4012i',
    name: 'KYOCERA TASKalfa 4012i',
    model: 'TASKalfa 4012i',
    series: 'TASKalfa',
    colour: 'Monochrome',
    category: 'A3 monochrome MFP',
    shortDescription:
      'A reliable A3 monochrome MFP printing at 40 ppm in A4, with 1,200 dpi quality and a 600K long-life engine.',
    overview:
      'The TASKalfa 4012i is an A3 monochrome multifunction printer that combines reliability, flexibility and productivity in a single device. It prints at up to 40 pages per minute in A4 at 1,200 dpi, is controlled from a 9-inch colour touch panel, and is built around a long-life engine rated for 600,000 pages. A large standard hard disk and paper capacity of up to 4,100 sheets suit busy departments and shared offices.',
    highlights: [
      { label: 'Print speed', value: 'Up to 40 ppm (A4)' },
      { label: 'Paper capacity', value: '1,100 sheets std · 4,100 max' },
      { label: 'Resolution', value: '1,200 dpi print quality' },
    ],
    keyFeatures: [
      '1,200 dpi print resolution for high-quality output',
      'High-reliability 600K long-life engine',
      'New low-temperature-fixing toner for a more environmentally friendly product',
      '9-inch colour touch panel',
      '320 GB hard disk and 8 GB SSD as standard',
      'HyPAS solution platform for powerful customisation',
    ],
    standardFeatures: [
      'Print, copy and scan; fax optional',
      'Standard duplex printing (A5R to A3 / Ledger)',
      '2 GB memory',
      'Two 500-sheet cassettes and a 100-sheet multipurpose tray',
      'Output capacity of 250 + 50 sheets',
      '320 GB HDD and 8 GB SSD',
    ],
    optionalAccessories: [
      'DP-7100 (140-sheet reversing), DP-7110 (270-sheet one-pass duplex scanning) or DP-7120 (50-sheet reversing) document processor',
      'PF-791 paper feeder (2 x 500 sheets) and PF-810 paper feeder (2 x 1,500 sheets)',
      'DF-7120 1,000-sheet finisher and DF-791 3,000-sheet finisher',
      'PH-7C punch unit',
      'MT-730(B) 7-bin mailbox sorter',
      'SH-10 and SH-12 staple units',
      'Fax System 12',
      'TK-7220 toner kit (35,000 pages at 5% A4 coverage)',
      'MK-7129 maintenance kit (600,000 pages)',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A3 monochrome multifunctional printer' },
          { label: 'Technology', value: 'KYOCERA TASKalfa laser MFP' },
          { label: 'Processor', value: 'Freescale QorIQ T1024 (dual core), 1.0 GHz' },
          { label: 'Memory', value: '2 GB RAM standard' },
          { label: 'Storage', value: '320 GB HDD and 8 GB SSD (standard)' },
          { label: 'Control panel', value: '9-inch colour touch panel' },
          { label: 'Warm-up time', value: '18 seconds' },
          { label: 'First page out', value: 'Print 4.2 s, copy 3.6 s (monochrome)' },
          { label: 'Duty cycle', value: 'Maximum 165,000 pages per month' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: 'Up to 40 ppm' },
          { label: 'Print resolution', value: '1,200 x 1,200 dpi' },
          { label: 'Duplex printing', value: 'Standard; A5R to A3 / Ledger; 60–163 g/m²' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Scan speed (A4, 300 dpi, DP-7100)', value: '80 ipm simplex, mono/colour' },
          { label: 'Scan resolution', value: '600, 400, 300, 200 dpi; 200 x 100 and 200 x 400 dpi' },
          { label: 'Dual-scan option', value: 'DP-7110: up to 160 ipm duplex (mono/colour)' },
        ],
      },
      {
        title: 'Fax (optional)',
        rows: [
          { label: 'Original size', value: 'A3 / Ledger to A5 / Statement' },
          { label: 'Transmission', value: '33.6 kbps; coding MMR, MR, MH, JBIG' },
          { label: 'Fax features', value: 'Network fax, internet fax (optional), dual fax with Fax System 12, rotate transmission and reception' },
        ],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Standard input', value: '2 x 500-sheet cassettes + 100-sheet multipurpose tray (1,100 sheets)' },
          { label: 'Maximum input', value: '4,100 sheets (main unit + PF-810 + multipurpose tray)' },
          { label: 'Paper weight', value: 'Cassette 60–163 g/m²; multipurpose tray 45–256 g/m²' },
          { label: 'Output capacity', value: '250 sheets + 50 sheets (face down / with JS-7100 installed)' },
        ],
      },
      {
        title: 'Physical & power',
        rows: [
          { label: 'Dimensions (W x D x H)', value: '594 x 696 x 683 mm' },
          { label: 'Weight', value: '58 kg' },
          { label: 'Power, copy/print', value: '600 W or less' },
          { label: 'Noise, copy/print', value: '67.0 dB(A)' },
        ],
      },
    ],
    image: `${SG}/taskalfa-4012i/assets/images/taskalfa-4012i.jpg`,
    imageAlt: 'KYOCERA TASKalfa 4012i A3 monochrome multifunction printer',
    imageSourceUrl: `${SG}/taskalfa-4012i/`,
    sourceUrl: `${SG}/taskalfa-4012i/`,
    sources: [
      { label: 'Kyocera Singapore – overview', url: `${SG}/taskalfa-4012i/` },
      { label: 'Kyocera Singapore – specifications', url: `${SG}/taskalfa-4012i/spec.html` },
      { label: 'Kyocera Asia – options', url: 'https://www.kyoceradocumentsolutions.com/asia/en/products/mfp/taskalfa-4012i/option.html' },
      { label: 'Kyocera Mexico – technical specifications', url: 'https://mx.kyoceradocumentsolutions.com/en/products-services/hardware/a3/taskalfa-4012i.html' },
    ],
    omitted: ['Per-model scan-to-destination list and interface list (the 4012i column was blank on the pages consulted).'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-5002i',
    name: 'KYOCERA TASKalfa 5002i',
    model: 'TASKalfa 5002i',
    series: 'TASKalfa',
    colour: 'Monochrome',
    category: 'A3 monochrome MFP',
    shortDescription:
      'A 50 ppm A3 monochrome MFP with up to 7,150 sheets of paper capacity, SRA3 support and top-class security.',
    overview:
      'The TASKalfa 5002i is a high-speed A3 monochrome multifunction printer for busy departments. It prints at up to 50 pages per minute in A4, handles media from A6R up to SRA3 and up to 300 g/m², and can be expanded to 7,150 sheets of input. A built-in Trusted Platform Module provides top-class security, the HyPAS-compatible platform supports business applications, and a motion sensor with three detection levels improves everyday convenience.',
    highlights: [
      { label: 'Print speed', value: 'Up to 50 ppm (A4)' },
      { label: 'Paper capacity', value: '1,150 sheets std · 7,150 max' },
      { label: 'Resolution', value: '1,200 x 1,200 dpi print' },
    ],
    keyFeatures: [
      'Top-class security with an installed TPM (Trusted Platform Module)',
      'New solution platform compatible with HyPAS',
      'Motion sensor with three detection levels',
      'Paper from A6R to SRA3 (320 x 450 mm), 52–300 g/m²',
      '4 GB memory and 8 GB SSD as standard',
      'Up to 7,150 sheets of input with options',
    ],
    standardFeatures: [
      'Copy, print and scan; fax optional',
      'Standard duplex printing (A6R to SRA3)',
      '9-inch colour touch LCD',
      'Two 500-sheet cassettes and a 150-sheet multipurpose tray',
      'Wired and optional wireless networking, internet fax option',
      'USB 2.0, Gigabit Ethernet, 4 x USB host, NFC tag',
    ],
    optionalAccessories: [
      'DP-7100 (140-sheet reversing) and DP-7110 (270-sheet one-pass duplex scanning) document processors',
      'PF-7100 (2 x 500 sheets), PF-7110 (2 x 1,500 sheets) paper feeders and PF-7120 (3,000-sheet side deck)',
      'DF-7100 inner finisher, DF-7120 (1,000 sheets) and DF-7110 (4,000 sheets) finishers',
      'PH-7C and PH-7120 punch units',
      'MT-730(B) 7-bin mailbox and JS-7100 inner job separator',
      'BF-730 booklet folder',
      '320 GB hard disk',
      'TK-6329 toner kit (35,000 pages at 6% A4 coverage)',
      'MK-6325 maintenance kit (600,000 pages)',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A3 monochrome multifunctional printer' },
          { label: 'Functions', value: 'Copy, print, scan; fax optional' },
          { label: 'Processor', value: 'T1024 (dual core), 1.2 GHz' },
          { label: 'Memory / storage', value: '4 GB RAM (max 4 GB); 8 GB SSD standard; optional 320 GB HDD' },
          { label: 'Control panel', value: '9-inch colour touch LCD' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: '50 ppm, monochrome' },
          { label: 'First print-out time', value: '4.3 seconds (monochrome)' },
          { label: 'Print resolution', value: '1,200 x 1,200 dpi' },
          { label: 'Duplex printing', value: 'A6R to SRA3; 64–256 g/m²' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Copy size', value: 'Maximum A3 (Legal) to minimum A6R' },
          { label: 'First copy time', value: '3.7 seconds (monochrome)' },
          { label: 'Copy resolution', value: '600 x 600 dpi' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Scan speed, DP-7100 (A4, 300 dpi)', value: '80/80 ipm simplex; 48/48 ipm duplex (mono/colour)' },
          { label: 'Scan speed, DP-7110 dual scan (A4, 300 dpi)', value: '100/100 ipm simplex; 180/180 ipm duplex (mono/colour)' },
        ],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Standard input', value: '2 x 500-sheet cassettes + 150-sheet multipurpose tray' },
          { label: 'Maximum input', value: '7,150 sheets with options' },
          { label: 'Paper sizes', value: 'A6R to SRA3 (320 x 450 mm); cassette 1 up to A4R (Legal)' },
          { label: 'Paper weight', value: '52–300 g/m²' },
          { label: 'Output capacity', value: '500 sheets face up + 100 sheets face down (with inner job separator)' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Interfaces', value: 'USB 2.0 Hi-Speed x1, Ethernet 10/100/1000BASE-T, USB host x4, NFC tag x1' },
        ],
      },
      {
        title: 'Physical & power',
        rows: [
          { label: 'Dimensions (W x D x H)', value: '602 x 665 x 790 mm' },
          { label: 'Weight', value: 'Approx. 82 kg' },
          { label: 'Power, copy/print', value: '710 W or less' },
          { label: 'Power, standby / energy saver', value: '40 W or less / 1.0 W or less' },
          { label: 'Noise, copy/print', value: '71 dB(A); standby 35 dB(A)' },
        ],
      },
    ],
    image: `${SG}/taskalfa-6002i/assets/images/taskalfa-5002i.jpg`,
    imageAlt: 'KYOCERA TASKalfa 5002i A3 monochrome multifunction printer',
    imageSourceUrl: `${SG}/taskalfa-6002i/`,
    sourceUrl: `${SG}/taskalfa-6002i/`,
    sources: [
      { label: 'Kyocera Singapore – overview (TASKalfa 4002i/5002i/6002i)', url: `${SG}/taskalfa-6002i/` },
      { label: 'Kyocera Singapore – specifications', url: `${SG}/taskalfa-6002i/spec.html` },
      { label: 'Kyocera Singapore – options', url: `${SG}/taskalfa-6002i/option.html` },
    ],
    omitted: ['Duty cycle (not listed on the pages consulted).', 'Rows shown blank for the 5002i column were applied only where the page states they apply to all models in the range.'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-8003i',
    name: 'KYOCERA TASKalfa 8003i',
    model: 'TASKalfa 8003i',
    series: 'TASKalfa',
    colour: 'Monochrome',
    category: 'A3 monochrome production-class MFP',
    shortDescription:
      'A high-volume 80 ppm monochrome MFP with a 10.1-inch touch screen, 220 ipm scanning and capacity for 7,650 sheets.',
    overview:
      'The TASKalfa 8003i is a high-speed monochrome multifunction printer for high-volume offices and print rooms. It delivers 80 pages per minute at up to 1,200 x 1,200 dpi, handles stocks up to 12" x 18" and substrates up to 300 gsm, and scans at up to 220 images per minute. A 10.1-inch colour touch screen provides an intuitive interface, and a broad range of finishing options supports demanding, high-volume workflows.',
    highlights: [
      { label: 'Print speed', value: '80 ppm, monochrome' },
      { label: 'Paper capacity', value: 'Up to 7,650 sheets' },
      { label: 'Scan speed', value: 'Up to 220 ipm' },
    ],
    keyFeatures: [
      'Engine speed of up to 80 ppm, black and white',
      '10.1-inch colour touch screen with an intuitive interface',
      'Output up to 1,200 x 1,200 dpi',
      'Handles stocks up to 12" x 18" and substrates up to 300 gsm',
      'Scanning up to 220 ipm',
      'Finishing options for high-speed, high-volume workplaces',
    ],
    standardFeatures: [
      'Copy, print and scan; fax optional',
      'Standard duplex printing (5.5" x 8.5" to 12" x 18", 60–256 gsm)',
      '270-sheet dual-scan document processor',
      'Dual 500-sheet and dual 1,500-sheet trays plus 150-sheet multipurpose tray',
      'Output up to 4,000 sheets',
      'Zoom 25–400%, continuous copy up to 9,999',
    ],
    optionalAccessories: [
      'Fax System 12 (G3, 33.6 kbps modem)',
      'TK-6727 toner kit (70,000-page yield)',
      'Paper feeders and finishing units – ask KG TEK LTD which configuration suits your office',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A3 monochrome MFP, up to 12" x 18"' },
          { label: 'Processor', value: 'Freescale QorIQ T1024, dual core, 1.4 GHz' },
          { label: 'Control panel', value: '10.1-inch colour touch screen' },
          { label: 'Warm-up time', value: '30 seconds or less' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed', value: '80 ppm, monochrome' },
          { label: 'Print resolution', value: 'Up to 1,200 x 1,200 dpi' },
          { label: 'Duplex printing', value: 'Standard; 5.5" x 8.5" to 12" x 18"; 60–256 gsm' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Maximum original size', value: '11" x 17"' },
          { label: 'Zoom', value: '25–400% in 1% steps' },
          { label: 'Continuous copy', value: 'Up to 9,999' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Document processor', value: '270 sheets, dual scan' },
          { label: 'Scan speed', value: 'Up to 120 ipm simplex / 220 ipm duplex' },
          { label: 'Scan resolution', value: '200 x 100 to 600 x 600 dpi' },
          { label: 'Maximum scan size', value: '11" x 17"' },
          { label: 'File types', value: 'PDF, TIFF, JPEG, XPS' },
        ],
      },
      {
        title: 'Fax (optional)',
        rows: [{ label: 'Fax', value: 'G3, 33.6 kbps modem, optional Fax System 12' }],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Input capacity', value: 'Dual 500-sheet trays, dual 1,500-sheet trays and 150-sheet multipurpose tray' },
          { label: 'Maximum input', value: 'Up to 7,650 sheets with options' },
          { label: 'Output capacity', value: 'Up to 4,000 sheets' },
        ],
      },
      {
        title: 'Power',
        rows: [
          { label: 'Printing / copying', value: '1,200 W' },
          { label: 'Ready / low-power / sleep', value: '220 W / 100 W / under 1.0 W' },
        ],
      },
    ],
    image:
      'https://www.kyoceradocumentsolutions.us/adobe/dynamicmedia/deliver/dm-aid--f6d32637-2412-4113-b72b-cbd6a45a858b/square-540x540-product-information-taskalfa-8003i-comb24-l.png?quality=86&preferwebp=true&width=540',
    imageAlt: 'KYOCERA TASKalfa 8003i high-speed monochrome multifunction printer',
    imageSourceUrl: `${US}/TASKALFA8003I.html`,
    sourceUrl: `${US}/TASKALFA8003I.html`,
    sources: [{ label: 'Kyocera USA – product page', url: `${US}/TASKALFA8003I.html` }],
    omitted: ['Interfaces, memory, duty cycle, dimensions and weight (not published on the page consulted).'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-2553ci',
    name: 'KYOCERA TASKalfa 2553ci',
    model: 'TASKalfa 2553ci',
    series: 'TASKalfa',
    colour: 'Colour',
    category: 'A3 colour MFP',
    shortDescription:
      'An A3 colour multifunction printer with 25 ppm colour and monochrome output, 1,200 dpi quality and a 10.1-inch touch panel.',
    overview:
      'The TASKalfa 2553ci is an A3 colour multifunction printer that prints and copies at 25 pages per minute in both colour and monochrome (A4). It offers true 1,200 x 1,200 dpi print resolution, a 10.1-inch colour touch panel, a color-matching algorithm that brings output closer to originals, and a HyPAS-compatible platform. A wide choice of document processors, paper feeders and finishers lets it be configured for different office needs.',
    highlights: [
      { label: 'Print speed', value: '25 ppm colour & mono (A4)' },
      { label: 'Resolution', value: '1,200 x 1,200 dpi' },
      { label: 'Control panel', value: '10.1-inch colour touch' },
    ],
    keyFeatures: [
      'High image quality with a colour-matching algorithm that brings colours closer to the original',
      'Real 1,200 x 1,200 dpi print resolution',
      '10.1-inch colour touch panel with easy navigation',
      'New solution platform compatible with HyPAS',
      'Motion sensor with three detection levels',
      'Supports SRA3 (320 x 450 mm) paper from the standard cassette',
    ],
    standardFeatures: [
      'Colour print, copy and scan; fax optional',
      'AirPrint, Mopria and KYOCERA Mobile Print',
      'USB 2.0, Gigabit Ethernet, 4 x USB host and NFC tag',
      'Scan to SMB, e-mail, FTP / FTP over SSL, USB, TWAIN and WSD',
      'Zoom 25–400% in 1% steps',
    ],
    optionalAccessories: [
      'DP-7100 (140-sheet reversing), DP-7110 (270-sheet one-pass duplex scanning), DP-7120 (50-sheet reversing) and DP-7130 (270-sheet with double-feed detection) document processors',
      'PF-7100 paper feeder (2 x 500 sheets)',
      'HD-12 320 GB hard disk',
      'Searchable PDF option',
      'Fax system (dual and network fax)',
      'TK-8349 toner kit (12,000 pages C/M/Y; 20,000 pages black, 5% A4 coverage)',
      'MK-8335 maintenance kits',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A3 colour multifunctional printer' },
          { label: 'Functions', value: 'Copy, print, scan; fax optional' },
          { label: 'Control panel', value: '10.1-inch colour touch panel' },
          { label: 'Power, copy/print', value: '510 W' },
          { label: 'Noise, copy/print', value: '67 dB(A)' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed (A4)', value: '25 ppm, colour and monochrome' },
          { label: 'First print-out time', value: '7.0 s monochrome / 9.2 s colour' },
          { label: 'Print resolution', value: '1,200 x 1,200 dpi (4,800 equivalent x 1,200 dpi)' },
          { label: 'Printer languages', value: 'PRESCRIBE, PCL 6 (PCL-XL, PCL 5c), KPDL 3 (PostScript 3 compatible), XPS, OpenXPS, PDF direct print' },
          { label: 'Mobile printing', value: 'AirPrint, Mopria, KYOCERA Mobile Print' },
          { label: 'USB memory printing', value: 'TIFF, JPEG, PDF, XPS' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'First copy time', value: '6.4 s monochrome / 8.5 s colour' },
          { label: 'Zoom', value: '25–400% in 1% steps' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Scan speed, DP-7120 (A4, 300 dpi)', value: '48/48 ipm simplex; 15/15 ipm duplex (mono/colour)' },
          { label: 'Scan speed, DP-7100', value: '80/80 ipm simplex; 48/48 ipm duplex' },
          { label: 'Scan speed, DP-7110 dual scan', value: '80/80 ipm simplex; 160/160 ipm duplex' },
          { label: 'Scan speed, DP-7130 dual scan with double-feed detection', value: '100/100 ipm simplex; 180/180 ipm duplex' },
          { label: 'Colour modes', value: 'Auto colour (colour/grey), auto colour (colour/B&W), full colour, grayscale, black & white' },
          { label: 'Scan resolution', value: '600, 400, 300, 200 dpi; 200 x 400; 200 x 100 dpi' },
          { label: 'File formats', value: 'TIFF, JPEG, XPS, OpenXPS, PDF (MMR / JPG compression, high-compression), PDF/A, encrypted PDF, searchable PDF (optional)' },
          { label: 'Scan destinations', value: 'SMB, e-mail, FTP / FTP over SSL, USB, TWAIN, WSD' },
          { label: 'Address storage', value: '2,000 addresses; 500 groups' },
        ],
      },
      {
        title: 'Fax (optional)',
        rows: [
          { label: 'Original size', value: 'Maximum A3 (Legal) to minimum A6' },
          { label: 'Transmission', value: '33.6 kbps; coding MMR, MR, MH, JBIG; 12 MB memory' },
          { label: 'Network / dual fax', value: 'Yes' },
        ],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Paper size / weight', value: 'Up to SRA3 (320 x 450 mm) and 300 g/m² from the standard cassette (series brochure)' },
          { label: 'Optional feeder', value: 'PF-7100: 2 x 500 sheets' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [
          { label: 'Interfaces', value: 'USB 2.0 Hi-Speed x1, Ethernet 10/100/1000BASE-T, USB host x4, NFC tag x1' },
          { label: 'Operating systems', value: 'Windows Server 2003–2012 R2, Windows Vista/7/8/8.1, macOS X 10.5 or later, Linux' },
        ],
      },
    ],
    image: `${SG}/taskalfa-6053ci/assets/images/taskalfa-2553ci.jpg`,
    imageAlt: 'KYOCERA TASKalfa 2553ci A3 colour multifunction printer',
    imageSourceUrl: `${SG}/taskalfa-6053ci/`,
    sourceUrl: `${SG}/taskalfa-6053ci/`,
    sources: [
      { label: 'Kyocera Singapore – overview (TASKalfa 2553ci–6053ci)', url: `${SG}/taskalfa-6053ci/` },
      { label: 'Kyocera Singapore – specifications', url: `${SG}/taskalfa-6053ci/spec.html` },
      { label: 'Kyocera Asia – options', url: 'https://www.kyoceradocumentsolutions.com/asia/en/products/mfp/taskalfa-6053ci/option.html' },
      {
        label: 'Kyocera Asia – series brochure (PDF)',
        url: 'https://www.kyoceradocumentsolutions.com/asia/en/products/catalog/pdf/Brochure_TASKalfa_2553ci_3253ci_4053ci_5053ci_6053ci_AS.pdf',
      },
    ],
    omitted: [
      'Memory, storage, warm-up time, standard paper capacity, output capacity, dimensions and weight were blank for the 2553ci column on the Kyocera spec page and are omitted.',
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'taskalfa-3554ci',
    name: 'KYOCERA TASKalfa 3554ci',
    model: 'TASKalfa 3554ci',
    series: 'TASKalfa',
    colour: 'Colour',
    category: 'A3 colour MFP',
    shortDescription:
      'A speedy A3 colour MFP delivering 35 ppm in both colour and black-and-white, with up to 7,150 sheets of paper capacity.',
    overview:
      'The TASKalfa 3554ci is an A3 colour multifunction printer for offices that need to minimise downtime and optimise workflows. It prints and copies at up to 35 pages per minute in both colour and black-and-white at up to 1,200 x 1,200 dpi, scans at up to 200 ipm in duplex, and offers a simpler 10.1-inch user interface. Enhanced security features, HyPAS support and AirPrint round out the package.',
    highlights: [
      { label: 'Print speed', value: '35 ppm colour & mono' },
      { label: 'Paper capacity', value: 'Up to 7,150 sheets' },
      { label: 'Scan speed', value: 'Up to 200 ipm (duplex)' },
    ],
    keyFeatures: [
      'Up to 35 ppm in black-and-white and colour',
      'Simpler, more intuitive 10.1-inch user interface',
      'Output up to 1,200 x 1,200 dpi',
      'Enhanced security including S/MIME encryption, SCEP auto certificate update, SIEM event monitoring and TLS',
      'Scanning up to 200 ipm (duplex)',
      'HyPAS-enabled, with KNM, MyQ and KFS support, plus AirPrint',
    ],
    standardFeatures: [
      'Colour print, copy and scan; fax optional',
      'Standard duplex printing (5.5" x 8.5" to 12" x 18", 60–256 gsm)',
      'Dual 500-sheet trays and a 150-sheet multipurpose tray',
      'Output capacity up to 4,000 sheets',
      'Scan to SMB folder, e-mail, FTP / FTP over SSL, USB, WSD, TWAIN and DSM',
      'Continuous copy up to 9,999; zoom 25–400%',
    ],
    optionalAccessories: [
      'Dual-scan document processor (320 sheets)',
      'IB-50 Gigabit Ethernet dual NIC',
      'IB-51 wireless LAN, including 5 GHz multi-band',
      '320 GB or 1 TB hard disk',
      'Super G3 fax',
      'PCL barcode SD card',
      'Searchable PDF or MS Office scan formats',
    ],
    specGroups: [
      {
        title: 'General',
        rows: [
          { label: 'Type', value: 'A3 colour MFP (up to 11" x 17")' },
          { label: 'Processor', value: 'ARM Cortex-A53, 1.6 GHz' },
          { label: 'Control panel', value: '10.1-inch user interface' },
          { label: 'Warm-up time', value: '18 seconds or less' },
          { label: 'Time to first print', value: '5.9 s monochrome / 7.7 s colour' },
          { label: 'Power', value: '640 W printing/copying; 40 W ready; 1.0 W or less sleep' },
          { label: 'Operating systems', value: 'Windows 8.1/10/Server 2012–2019; macOS X; Chrome OS' },
        ],
      },
      {
        title: 'Printing',
        rows: [
          { label: 'Print speed', value: '35 ppm monochrome / 35 ppm colour' },
          { label: 'Print resolution', value: 'Up to 1,200 x 1,200 dpi' },
          { label: 'Duplex printing', value: 'Standard; statement (5.5" x 8.5") to 12" x 18"; 60–256 gsm' },
          { label: 'Fonts', value: '136 KPDL 3, 93 PCL 6, 1 bitmap' },
        ],
      },
      {
        title: 'Copying',
        rows: [
          { label: 'Maximum original size', value: '11" x 17"' },
          { label: 'Continuous copy', value: '1–9,999' },
          { label: 'Zoom', value: '25–400% in 1% steps' },
        ],
      },
      {
        title: 'Scanning',
        rows: [
          { label: 'Scan speed', value: 'Up to 100 ipm simplex / 200 ipm duplex' },
          { label: 'Scan resolution', value: 'Up to 600 x 600 dpi' },
          { label: 'Maximum scan size', value: '11" x 17"' },
          { label: 'Scan destinations', value: 'SMB folder, e-mail, FTP, FTP over SSL, USB, WSD, TWAIN, DSM' },
          { label: 'File types', value: 'TIFF, JPEG, XPS, OpenXPS, PDF (optional searchable PDF or MS Office)' },
          { label: 'Document processor', value: 'Optional dual-scan, 320 sheets' },
        ],
      },
      {
        title: 'Fax (optional)',
        rows: [{ label: 'Fax', value: 'G3, 33.6 kbps modem, under 3 seconds per page; network fax, duplex, encrypted and polling; max original 11" x 17"' }],
      },
      {
        title: 'Paper handling',
        rows: [
          { label: 'Paper input', value: 'Dual 500-sheet trays and 150-sheet multipurpose tray' },
          { label: 'Maximum input', value: 'Up to 7,150 sheets with options' },
          { label: 'Output capacity', value: 'Up to 4,000 sheets' },
        ],
      },
      {
        title: 'Connectivity',
        rows: [{ label: 'Network options', value: 'IB-50 Gigabit Ethernet dual NIC; IB-51 wireless LAN; 5 GHz multi-band wireless LAN' }],
      },
      {
        title: 'Consumables',
        rows: [{ label: 'Toner yield (5% A4)', value: '20,000 pages cyan, magenta, yellow; 30,000 pages black' }],
      },
    ],
    image:
      'https://www.kyoceradocumentsolutions.us/adobe/dynamicmedia/deliver/dm-aid--9f37df11-6e21-4966-9bc7-af051284792d/540x540-taskalfa-3554ci-comb18-l.png?quality=86&preferwebp=true&width=540',
    imageAlt: 'KYOCERA TASKalfa 3554ci A3 colour multifunction printer',
    imageSourceUrl: `${US}/TASKALFA3554CI.html`,
    sourceUrl: `${US}/TASKALFA3554CI.html`,
    sources: [
      { label: 'Kyocera USA – product page', url: `${US}/TASKALFA3554CI.html` },
      { label: 'Kyocera Europe – product page (toner yields)', url: `${EU}/TASKALFA3554CI.html` },
    ],
    omitted: ['Memory, duty cycle, dimensions and weight (not published on the pages consulted).'],
  },
]

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)

export const seriesList = ['ECOSYS', 'TASKalfa'] as const
