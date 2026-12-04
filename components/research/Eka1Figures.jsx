// Figures, numbers and the results table for the EKA-1 report page
// (pages/research/eka_1.mdx).
//
// The five charts are the ones in the EKA-1 blog the team sent on 2026-12-03
// (eka1-blog.html). Same data and colours; only the grey text and grid lines
// use the site's colours, and the line chart is 24 units wider so its longest
// label ("Gemma-4-26B-A4B") isn't cut off. Hovering a layer, point or bar
// shows its value. Figures are at most 760px wide and centred, like the
// charts on the Loop post. The bar charts are page elements (see BarChart) so
// they fit phones; the line chart stays an SVG and scrolls sideways on phones
// instead of shrinking its text.

const FIGURE = "my-10 mx-auto max-w-[760px]";
const FIG_TITLE = "font-geist text-[15px] font-medium text-ink mb-3";
const FIG_CAPTION = "font-geist text-sm leading-relaxed text-muted mt-3";
const CHART = "block w-full h-auto min-w-[520px]";

const Figure = ({ title, caption, children }) => (
  <figure className={FIGURE}>
    <div className={FIG_TITLE}>{title}</div>
    <div className="overflow-x-auto">{children}</div>
    <figcaption className={FIG_CAPTION}>{caption}</figcaption>
  </figure>
);

const LayerStripSvg = ({ className = "", style }) => (
  <svg viewBox="0 0 728 44" role="img" aria-label="The 52 decoder layers of EKA-1: 23 Mamba-2, 23 Latent MoE and 6 attention layers" preserveAspectRatio="none" className={className} style={style}>
    <rect x="0" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 0: Mamba-2</title>
    </rect>
    <rect x="14" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 1: Latent MoE</title>
    </rect>
    <rect x="28" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 2: Mamba-2</title>
    </rect>
    <rect x="42" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 3: Latent MoE</title>
    </rect>
    <rect x="56" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 4: Mamba-2</title>
    </rect>
    <rect x="70" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 5: Multi-Latent Attention</title>
    </rect>
    <rect x="84" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 6: Latent MoE</title>
    </rect>
    <rect x="98" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 7: Mamba-2</title>
    </rect>
    <rect x="112" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 8: Latent MoE</title>
    </rect>
    <rect x="126" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 9: Mamba-2</title>
    </rect>
    <rect x="140" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 10: Latent MoE</title>
    </rect>
    <rect x="154" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 11: Mamba-2</title>
    </rect>
    <rect x="168" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 12: Multi-Latent Attention</title>
    </rect>
    <rect x="182" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 13: Latent MoE</title>
    </rect>
    <rect x="196" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 14: Mamba-2</title>
    </rect>
    <rect x="210" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 15: Latent MoE</title>
    </rect>
    <rect x="224" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 16: Mamba-2</title>
    </rect>
    <rect x="238" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 17: Latent MoE</title>
    </rect>
    <rect x="252" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 18: Mamba-2</title>
    </rect>
    <rect x="266" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 19: Multi-Latent Attention</title>
    </rect>
    <rect x="280" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 20: Latent MoE</title>
    </rect>
    <rect x="294" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 21: Mamba-2</title>
    </rect>
    <rect x="308" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 22: Latent MoE</title>
    </rect>
    <rect x="322" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 23: Mamba-2</title>
    </rect>
    <rect x="336" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 24: Latent MoE</title>
    </rect>
    <rect x="350" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 25: Mamba-2</title>
    </rect>
    <rect x="364" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 26: Multi-Latent Attention</title>
    </rect>
    <rect x="378" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 27: Latent MoE</title>
    </rect>
    <rect x="392" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 28: Mamba-2</title>
    </rect>
    <rect x="406" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 29: Latent MoE</title>
    </rect>
    <rect x="420" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 30: Mamba-2</title>
    </rect>
    <rect x="434" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 31: Latent MoE</title>
    </rect>
    <rect x="448" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 32: Mamba-2</title>
    </rect>
    <rect x="462" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 33: Multi-Latent Attention</title>
    </rect>
    <rect x="476" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 34: Latent MoE</title>
    </rect>
    <rect x="490" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 35: Mamba-2</title>
    </rect>
    <rect x="504" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 36: Latent MoE</title>
    </rect>
    <rect x="518" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 37: Mamba-2</title>
    </rect>
    <rect x="532" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 38: Latent MoE</title>
    </rect>
    <rect x="546" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 39: Mamba-2</title>
    </rect>
    <rect x="560" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 40: Latent MoE</title>
    </rect>
    <rect x="574" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 41: Mamba-2</title>
    </rect>
    <rect x="588" y="0" width="12" height="44" rx="2" fill="#0B2A6F">
    <title>Layer 42: Multi-Latent Attention</title>
    </rect>
    <rect x="602" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 43: Latent MoE</title>
    </rect>
    <rect x="616" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 44: Mamba-2</title>
    </rect>
    <rect x="630" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 45: Latent MoE</title>
    </rect>
    <rect x="644" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 46: Mamba-2</title>
    </rect>
    <rect x="658" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 47: Latent MoE</title>
    </rect>
    <rect x="672" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 48: Mamba-2</title>
    </rect>
    <rect x="686" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 49: Latent MoE</title>
    </rect>
    <rect x="700" y="0" width="12" height="44" rx="2" fill="#7EABDE">
    <title>Layer 50: Mamba-2</title>
    </rect>
    <rect x="714" y="0" width="12" height="44" rx="2" fill="#3172C4">
    <title>Layer 51: Latent MoE</title>
    </rect>
    </svg>
);

const TpotSvg = ({ className = "", style }) => (
  <svg viewBox="0 0 664 340" role="img" aria-label="Time per output token versus generation length with vLLM" className={className} style={style}>
    <line x1="46" x2="512" y1="300.0" y2="300.0" stroke="#E4E4E0"/>
    <text x="38" y="304.0" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>0</text>
    <line x1="46" x2="512" y1="259.4" y2="259.4" stroke="#E4E4E0"/>
    <text x="38" y="263.4" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>20</text>
    <line x1="46" x2="512" y1="218.9" y2="218.9" stroke="#E4E4E0"/>
    <text x="38" y="222.9" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>40</text>
    <line x1="46" x2="512" y1="178.3" y2="178.3" stroke="#E4E4E0"/>
    <text x="38" y="182.3" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>60</text>
    <line x1="46" x2="512" y1="137.7" y2="137.7" stroke="#E4E4E0"/>
    <text x="38" y="141.7" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>80</text>
    <line x1="46" x2="512" y1="97.1" y2="97.1" stroke="#E4E4E0"/>
    <text x="38" y="101.1" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>100</text>
    <line x1="46" x2="512" y1="56.6" y2="56.6" stroke="#E4E4E0"/>
    <text x="38" y="60.6" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>120</text>
    <line x1="46" x2="512" y1="16.0" y2="16.0" stroke="#E4E4E0"/>
    <text x="38" y="20.0" textAnchor="end" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>140</text>
    <text x="46.0" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>1K</text>
    <text x="139.2" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>3K</text>
    <text x="232.4" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>7K</text>
    <text x="325.6" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>15K</text>
    <text x="418.8" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>31K</text>
    <text x="512.0" y="318" textAnchor="middle" fontSize="12" fill="#5B5B57" style={{ fontVariantNumeric: "tabular-nums" }}>63K</text>
    <text x="279" y="336" textAnchor="middle" fontSize="12.5" fill="#5B5B57">Generated tokens per request</text>
    <text x="12" y="158" textAnchor="middle" fontSize="12.5" fill="#5B5B57" transform="rotate(-90 12 158)">ms per output token</text>
    <polyline points="46.0,243.7 139.2,232.3 232.4,211.0 325.6,177.4 418.8,121.2 512.0,29.7" fill="none" stroke="#92BAE5" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="243.7" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 27.7 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="232.3" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 33.4 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="211.0" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 43.9 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="177.4" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 60.4 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="121.2" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 88.1 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="29.7" r="2.4" fill="#92BAE5">
    <title>GLM-4.7-Flash: 133.2 ms at 63K</title>
    </circle>
    <polyline points="46.0,254.9 139.2,253.5 232.4,250.3 325.6,243.8 418.8,225.5 512.0,167.3" fill="none" stroke="#7EABDE" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="254.9" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 22.2 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="253.5" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 22.9 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="250.3" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 24.5 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="243.8" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 27.7 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="225.5" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 36.7 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="167.3" r="2.4" fill="#7EABDE">
    <title>Gemma-4-26B-A4B: 65.4 ms at 63K</title>
    </circle>
    <polyline points="46.0,262.0 139.2,258.5 232.4,252.0 325.6,239.3 418.8,214.8 512.0,165.2" fill="none" stroke="#588FD1" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="262.0" r="2.4" fill="#588FD1">
    <title>Param2-17B: 18.7 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="258.5" r="2.4" fill="#588FD1">
    <title>Param2-17B: 20.5 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="252.0" r="2.4" fill="#588FD1">
    <title>Param2-17B: 23.7 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="239.3" r="2.4" fill="#588FD1">
    <title>Param2-17B: 29.9 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="214.8" r="2.4" fill="#588FD1">
    <title>Param2-17B: 42.0 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="165.2" r="2.4" fill="#588FD1">
    <title>Param2-17B: 66.5 ms at 63K</title>
    </circle>
    <polyline points="46.0,255.8 139.2,254.5 232.4,249.1 325.6,237.6 418.8,215.3 512.0,182.2" fill="none" stroke="#4581CB" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="255.8" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 21.8 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="254.5" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 22.4 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="249.1" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 25.1 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="237.6" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 30.7 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="215.3" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 41.7 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="182.2" r="2.4" fill="#4581CB">
    <title>Sarvam-30B: 58.1 ms at 63K</title>
    </circle>
    <polyline points="46.0,277.6 139.2,277.8 232.4,274.1 325.6,266.6 418.8,253.9 512.0,232.9" fill="none" stroke="#1E64BE" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="277.6" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 11.1 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="277.8" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 10.9 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="274.1" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 12.8 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="266.6" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 16.5 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="253.9" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 22.7 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="232.9" r="2.4" fill="#1E64BE">
    <title>GPT-OSS-20B: 33.1 ms at 63K</title>
    </circle>
    <polyline points="46.0,252.1 139.2,252.8 232.4,258.9 325.6,257.2 418.8,258.9 512.0,249.4" fill="none" stroke="#3172C4" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="252.1" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 23.6 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="252.8" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 23.3 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="258.9" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 20.2 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="257.2" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 21.1 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="258.9" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 20.3 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="249.4" r="2.4" fill="#3172C4">
    <title>Nemotron-3-Nano: 24.9 ms at 63K</title>
    </circle>
    <polyline points="46.0,250.7 139.2,252.4 232.4,253.3 325.6,251.8 418.8,247.6 512.0,239.1" fill="none" stroke="#0B2A6F" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="46.0" cy="250.7" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 24.3 ms at 1K</title>
    </circle>
    <circle cx="139.2" cy="252.4" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 23.5 ms at 3K</title>
    </circle>
    <circle cx="232.4" cy="253.3" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 23.0 ms at 7K</title>
    </circle>
    <circle cx="325.6" cy="251.8" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 23.8 ms at 15K</title>
    </circle>
    <circle cx="418.8" cy="247.6" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 25.8 ms at 31K</title>
    </circle>
    <circle cx="512.0" cy="239.1" r="3.6" fill="#0B2A6F">
    <title>EKA-1: 30.0 ms at 63K</title>
    </circle>
    <text x="520" y="33.7" fontSize="13" fill="#92BAE5" fontWeight="500">GLM-4.7-Flash</text>
    <text x="520" y="169.2" fontSize="13" fill="#588FD1" fontWeight="500">Param2-17B</text>
    <text x="520" y="184.2" fontSize="13" fill="#7EABDE" fontWeight="500">Gemma-4-26B-A4B</text>
    <text x="520" y="199.2" fontSize="13" fill="#4581CB" fontWeight="500">Sarvam-30B</text>
    <text x="520" y="236.9" fontSize="13" fill="#1E64BE" fontWeight="500">GPT-OSS-20B</text>
    <text x="520" y="251.9" fontSize="13" fill="#0B2A6F" fontWeight="700">EKA-1</text>
    <text x="520" y="266.9" fontSize="13" fill="#3172C4" fontWeight="500">Nemotron-3-Nano</text>
    </svg>
);

// The three bar charts are plain page elements rather than SVG, so they fit a
// phone screen without shrinking the text. "width" is each bar's length in the
// team's original chart, so the proportions match it. BAR_LONGEST (a bit more
// than the longest bar, 405.3) fills the row minus BAR_VALUE_ROOM, which is
// always left free for the number after the bar, even on a phone.
const BAR_LONGEST = 410;
const BAR_VALUE_ROOM = "3.25rem";

const THROUGHPUT_BARS = [
  { label: "EKA-1", value: "3,087", width: 386.7, color: "#0B2A6F", eka: true },
  { label: "Nemotron-3-Nano", value: "2,644", width: 331.2, color: "#1E64BE" },
  { label: "GPT-OSS-20B", value: "2,271", width: 284.5, color: "#3172C4" },
  { label: "Sarvam-30B", value: "954", width: 119.6, color: "#4581CB" },
  { label: "Param2-17B", value: "920", width: 115.3, color: "#588FD1" },
  { label: "Muse-Glimmer-30B", value: "864", width: 108.2, color: "#6B9DD8" },
  { label: "Gemma-4-26B-A4B", value: "750", width: 94.0, color: "#7EABDE" },
  { label: "GLM-4.7-Flash", value: "391", width: 49.0, color: "#92BAE5" },
  { label: "Qwen3.8-27B", value: "253", width: 31.6, color: "#A5C8EB" },
];

const TOKENIZER_BARS = [
  { label: "EKA-1", value: "0.335", width: 124.1, color: "#0B2A6F", eka: true },
  { label: "Sarvam-105B", value: "0.354", width: 131.1, color: "#1E64BE" },
  { label: "Gemma-4-31B", value: "0.401", width: 148.5, color: "#3172C4" },
  { label: "GPT-OSS-120B", value: "0.442", width: 163.7, color: "#4581CB" },
  { label: "DeepSeek-V4-Pro", value: "0.640", width: 237.1, color: "#588FD1" },
  { label: "Nemotron-3-Super", value: "0.650", width: 240.8, color: "#6B9DD8" },
  { label: "Kimi-K2.6", value: "0.667", width: 247.1, color: "#7EABDE" },
  { label: "Qwen3-480B", value: "1.094", width: 405.3, color: "#92BAE5" },
];

const HUMANEVAL_BARS = [
  { label: "EKA-1", value: "95.1", width: 405.1, color: "#0B2A6F", eka: true },
  { label: "GPT-OSS-20B", value: "90.9", width: 387.2, color: "#1E64BE" },
  { label: "Qwen3.8-27B", value: "85.4", width: 363.8, color: "#3172C4" },
  { label: "Sarvam-30B", value: "84.8", width: 361.2, color: "#4581CB" },
  { label: "Nemotron-3-Nano", value: "74.4", width: 316.9, color: "#588FD1" },
  { label: "Muse-Glimmer", value: "65.2", width: 277.8, color: "#6B9DD8" },
  { label: "GLM-4.7-Flash", value: "41.5", width: 176.8, color: "#7EABDE" },
  { label: "Gemma-4-26B-A4B", value: "34.8", width: 148.2, color: "#92BAE5" },
];

const BarChart = ({ bars, label, unit = "" }) => (
  <ul aria-label={label} className="!list-none !p-0 !m-0 font-geist text-xs sm:text-[13px] text-ink">
    {bars.map(({ label: name, value, width, color, eka }) => (
      <li
        key={name}
        title={`${name}: ${value}${unit}`}
        className="!m-0 !text-xs sm:!text-[13px] !leading-none !font-geist grid grid-cols-[7.25rem_1fr] sm:grid-cols-[9rem_1fr] gap-x-2.5 items-center py-1"
      >
        <span className={`text-right truncate ${eka ? "font-bold" : "font-medium"}`}>
          {name}
        </span>
        <span className="flex items-center min-w-0">
          <span
            className="block h-[17px] shrink-0"
            style={{
              width: `calc((100% - ${BAR_VALUE_ROOM}) * ${(width / BAR_LONGEST).toFixed(4)})`,
              background: color,
              borderRadius: 3,
            }}
          />
          <span
            className={`ml-1.5 whitespace-nowrap ${eka ? "font-bold" : "font-medium"}`}
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {value}
          </span>
        </span>
      </li>
    ))}
  </ul>
);

// ---------------------------------------------------------------------------
// What the page uses
// ---------------------------------------------------------------------------

const STATS = [
  { value: "26.3B", label: "total parameters" },
  { value: "3.6B", label: "active per token" },
  { value: "64K", label: "token context window" },
  { value: "0.26 GiB", label: "cache and state for a 64K-token sequence" },
];

export const EkaStats = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-10">
    {STATS.map(({ value, label }) => (
      <div key={label} className="border border-hairline px-4 pt-4 pb-3.5">
        <div
          className="font-geist text-2xl md:text-[28px] leading-tight font-medium text-soket-blue tracking-tight"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {value}
        </div>
        <div className="font-geist text-sm leading-snug text-muted mt-1">
          {label}
        </div>
      </div>
    ))}
  </div>
);

const LAYER_LEGEND = [
  { color: "#7EABDE", label: "Mamba-2 (23)" },
  { color: "#3172C4", label: "Latent MoE, 128 experts (23)" },
  { color: "#0B2A6F", label: "Multi-Latent Attention (6)" },
];

export const LayerStripFigure = () => (
  <figure className={FIGURE}>
    <div className={FIG_TITLE}>The 52 layers of EKA-1, in order</div>
    <LayerStripSvg className="block w-full" style={{ height: 44 }} />
    <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-geist text-sm text-muted mt-3">
      {LAYER_LEGEND.map(({ color, label }) => (
        <span key={label} className="inline-flex items-center">
          <i
            className="inline-block w-3 h-3 mr-1.5"
            style={{ background: color, borderRadius: 2 }}
            aria-hidden="true"
          />
          {label}
        </span>
      ))}
    </div>
    <figcaption className={FIG_CAPTION}>
      Only the six dark slots attend to earlier tokens. Everything else either
      keeps a constant-size state (Mamba-2) or processes each token
      independently (MoE).
    </figcaption>
  </figure>
);

// Architecture diagram the team sent on 2026-12-03 (eka_architecture.svg),
// used as is. It is detailed, so it gets the full text width (not 760px) and
// clicking it opens the full-size file in a new tab.
const ARCHITECTURE_SVG = "/images/research_eka_1/eka-1-architecture.svg";

export const ArchitectureFigure = () => (
  <figure className="my-10">
    <div className={FIG_TITLE}>EKA-1 architecture</div>
    <a
      href={ARCHITECTURE_SVG}
      target="_blank"
      rel="noopener noreferrer"
      className="block !border-0"
      aria-label="Open the EKA-1 architecture diagram full size in a new tab"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ARCHITECTURE_SVG}
        width={1650}
        height={1320}
        loading="lazy"
        alt="EKA-1 architecture: a 52-layer hybrid decoder of 23 Mamba-2 blocks, 23 Latent MoE blocks and 6 Multi-Latent Attention blocks, between the token embedding and the LM head, plus one multi-token-prediction layer. Panels show (a) the Mamba-2 mixer block, (b) the latent-space MoE block with routed and shared experts, (c) the low-rank KV attention block (MLA) and (d) the MTP head."
        className="!m-0 !rounded-none border border-hairline"
      />
    </a>
    <figcaption className={FIG_CAPTION}>
      Left: the 52-layer decoder stack. Right: (a) the Mamba-2 mixer block,
      (b) the Latent MoE block, (c) the Multi-Latent Attention block and (d) the
      multi-token-prediction head.{" "}
      <a href={ARCHITECTURE_SVG} target="_blank" rel="noopener noreferrer">
        Open full size ↗
      </a>
    </figcaption>
  </figure>
);

export const TpotFigure = () => (
  <Figure
    title="Time per output token as generations grow (vLLM, lower is better)"
    caption="EKA-1's time per output token rises by only 23% from 1K to 64K generated tokens, under both vLLM and SGLang. Over the same range Sarvam-30B slows by 2.7× and GLM-4.7-Flash by 4.8× (vLLM). Nemotron-3-Nano, the other hybrid Mamba model, is similarly flat."
  >
    <TpotSvg className={CHART} />
  </Figure>
);

export const ThroughputFigure = () => (
  <Figure
    title="Output throughput at 64K generated tokens (vLLM, tokens per second)"
    caption="At 64K generated tokens EKA-1 has the highest throughput of every model we tested, with both engines: 3,087 tokens/s with vLLM (3.2× Sarvam-30B) and 2,583 tokens/s with SGLang (3.0× Sarvam-30B). With long prompts of 32K and 64K tokens, it also has the highest prefill throughput with both engines. On short prompts (15K tokens or less), GPT-OSS-20B is faster."
  >
    <BarChart bars={THROUGHPUT_BARS} label="Output throughput at 64K generated tokens, tokens per second" unit=" tokens/s" />
  </Figure>
);

export const TokenizerFigure = () => (
  <Figure
    title="Tokens per character on the 10 most widely spoken Indic languages (lower is better)"
    caption="EKA-1's tokenizer produces the fewest tokens of every open tokenizer we tested on the ten most widely spoken Indic languages, and also on math. It stays within about 3% of the best on English and 5% on code."
  >
    <BarChart bars={TOKENIZER_BARS} label="Tokens per character on the ten most widely spoken Indic languages" unit=" tokens per character" />
  </Figure>
);

export const HumanEvalFigure = () => (
  <Figure
    title="HumanEval, pass@1"
    caption="EKA-1 has the highest HumanEval (95.1) and HumanEval+ (89.6) scores of the eight models compared."
  >
    <BarChart bars={HUMANEVAL_BARS} label="HumanEval pass@1" />
  </Figure>
);

// [benchmark, category, EKA-1, rank, best of 8, Sarvam-30B]
const BENCHMARKS = [
  ["MMLU-Redux", "Knowledge", "80.5", "5 / 8", "91.9", "69.9"],
  ["MILU", "Indian languages", "49.9", "4 / 8", "72.6", "48.3"],
  ["XQuAD-IN", "Indian-language QA", "86.0", "4 / 8", "90.2", "62.6"],
  ["BoolQ", "Reading", "82.7", "6 / 8", "88.3", "84.0"],
  ["IFEval (prompt)", "Instruction following", "72.6", "8 / 8", "94.5", "77.1"],
  ["HumanEval", "Code", "95.1", "1 / 8", "95.1", "84.8"],
  ["HumanEval+", "Code", "89.6", "1 / 8", "89.6", "78.0"],
  ["MBPP", "Code", "89.9", "6 / 8", "95.5", "92.6"],
  ["MBPP+", "Code", "75.1", "8 / 8", "82.8", "78.8"],
  ["GSM8K", "Math", "92.0", "7 / 8", "95.1", "93.8"],
  ["MATH-500", "Math", "92.2", "7 / 8", "98.2", "97.0"],
];

const NUM = "text-right whitespace-nowrap";
const NUM_STYLE = { fontVariantNumeric: "tabular-nums" };

export const BenchmarkTable = () => (
  <>
    <div className="overflow-x-auto">
      <table style={{ minWidth: 520 }}>
        <thead>
          <tr>
            <th>Benchmark</th>
            <th className={NUM}>EKA-1</th>
            <th className={NUM}>Rank</th>
            <th className={NUM}>Best of 8</th>
            <th className={NUM}>Sarvam-30B</th>
          </tr>
        </thead>
        <tbody>
          {BENCHMARKS.map(([name, category, eka, rank, best, sarvam]) => {
            const first = rank.startsWith("1 ");
            return (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                  <span className="block text-[13px] text-muted">{category}</span>
                </td>
                <td className={NUM} style={NUM_STYLE}>
                  {first ? (
                    <span className="inline-block px-1.5 font-bold text-white bg-[#0B2A6F]">
                      {eka}
                    </span>
                  ) : (
                    eka
                  )}
                </td>
                <td className={NUM} style={NUM_STYLE}>{rank}</td>
                <td className={NUM} style={NUM_STYLE}>{best}</td>
                <td className={NUM} style={NUM_STYLE}>{sarvam}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    <div className="font-geist text-sm leading-relaxed text-muted mb-8">
      EKA-1&apos;s score, its rank among the eight models compared, the best
      score among them, and Sarvam-30B for reference. The other models are
      GPT-OSS-20B, Nemotron-3-Nano, Sarvam-30B, Muse-Glimmer, Gemma-4-26B-A4B,
      GLM-4.7-Flash and Qwen3.8-27B.
    </div>
  </>
);

export const Callout = ({ children }) => (
  <div className="border-l-[3px] border-soket-blue bg-[#F3F5FF] px-5 pt-4 pb-0.5 my-8 [&_p]:!mb-3">
    {children}
  </div>
);

// Square button in the site's style. The !-classes beat the blog styles,
// which colour and underline every link blue.
export const LinkButton = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center px-6 py-3 my-2 font-geist text-sm !text-white bg-soket-blue hover:bg-ink !border-0 transition-colors"
  >
    {children} ↗
  </a>
);
