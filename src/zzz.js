// import { useMemo, useState, useRef } from "react";
// import { Bar, getElementAtEvent } from "react-chartjs-2";
// import { useNavigate } from "react-router-dom";
// import ChartDataLabels from 'chartjs-plugin-datalabels';

// import {
//     BarElement,
//     CategoryScale,
//     Chart as ChartJS,
//     Legend,
//     LinearScale,
//     Title,
//     Tooltip,
// } from "chart.js";
// import { isDev, itemsDict, itemsChartConfig as config } from "../../constants";
// import { getItemColor } from "../../utils/utils";
// import { formatValue, getValueColor, getValueRaw } from "../../utils/chartUtils";
// import useMobile from "../../hooks/useMobile";

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend,
//     ChartDataLabels
// );

// const segmentedBarPlugin = {
//     id: "segmentedBar",

//     afterDatasetsDraw(chart) {
//         const { ctx } = chart;
//         const dataset = chart.data.datasets[0];
//         const meta = chart.getDatasetMeta(0);

//         const xScale = chart.scales.x;

//         meta.data.forEach((bar, index) => {
//             const value = Number(dataset.data[index]) || 0;

//             // The full available width represents 11 segments
//             const left = xScale.left;
//             const right = xScale.right;
//             const totalWidth = right - left;

//             const segments = 11;
//             const gap = 4;

//             const segmentWidth =
//     ((totalWidth - gap * (segments - 1)) / segments) * 0.25;

//             // Use the existing bar height
//             const height = bar.height;
//             const y = bar.y - height / 2;

//             // Your existing per-item color
//             const filledColor = dataset.segmentColors[index];

//             for (let i = 0; i < segments; i++) {
//                 const x = left + i * (segmentWidth + gap);

//                 ctx.save();

//                 ctx.beginPath();
//                 ctx.roundRect(
//                     x,
//                     y,
//                     segmentWidth,
//                     height,
//                     3
//                 );

//                 // Filled if <= value, empty otherwise
//                 ctx.fillStyle =
//                     i < value
//                         ? filledColor
//                         : "rgba(255, 255, 255, 0.25)"
// ;

//                 ctx.fill();

//                 ctx.restore();
//             }
//         });
//     },
// };

// const ImageChart = ({ barData, filters, options, legendItems, limit = 10, showFull }) => {
//     const chartRef = useRef(null);
//     const navigate = useNavigate();
//     const { isMobile } = useMobile();

//     const [images, setImages] = useState({});
//     const [imagesLoaded, setImagesLoaded] = useState(false);

//     const data = useMemo(() => {
//         if (!barData) return null;

//         //return Object.fromEntries(Object.entries(barData).slice(0, 5));

//         if (limit && !showFull) {
//             return Object.fromEntries(Object.entries(barData).slice(0, limit));
//         }
//         return barData;
//     }, [barData, limit, showFull]);

//     const chartData = useMemo(() => {
//         if (!data) return null;

//         return {
//             labels: Object.keys(data).map((item) => itemsDict[item] ? itemsDict[item].name : item),
//             datasets: [
//                 {
//                     data: Object.values(data).map(
//                         (item) => item?.loadouts_percentage
//                     ),

//                     pastValue: Object.values(data).map(
//                         (item) =>
//                             item?.loadouts_percentage + item?.change
//                     ),

//                     total: Object.values(data).map(
//                         (item) => item?.loadouts_total
//                     ),

//                     segmentColors: Object.keys(data).map(
//                         (item) => getItemColor(item)
//                     ),

//                     backgroundColor: "transparent",
//                     borderWidth: 0,
//                     barThickness: options.barSize,
//                 },
//             ],
//         };
//     }, [data]);

//     const chartHeight = useMemo(() => {
//         if (!data) return 0;
//         return Object.keys(data).length * options.sectionSize;
//     }, [data]);

//     useMemo(() => {
//         if (!itemsDict) return;
//         const images = {};
//         let loadedCount = 0;
//         Object.keys(itemsDict).forEach((key) => {
//             const image = new Image();
//             image.src = itemsDict[key]?.image;
//             image.onload = () => {
//                 images[key] = image;
//                 loadedCount += 1;
//                 if (loadedCount === Object.keys(itemsDict).length) {
//                     setImages(images);
//                     setImagesLoaded(true);
//                 }
//             };
//         });
//     }, [itemsDict]);

//     const getChartYOffset = () => {
//         const offsets = config.chartYOffset[filters.page];
//         if (!offsets) return 0;
//         return isDev ? offsets.dev : offsets.prod;
//     };

//     const getChartXOffset = () => {
//         const { page, category } = filters;
//         const mode = isDev ? 'dev' : 'prod';
//         let offsets = config.chartXOffset[page];
//         if (page === 'weapons') offsets = offsets[category];
//         return offsets ? offsets[mode] : 0;
//     };

//     const getImageDimensions = () => {
//         const { page, category } = filters;
//         const mode = isDev ? 'dev' : isMobile ? 'mobile' : 'prod';
//         let imgDim = config.imageDimensions[page];
//         if (page === 'weapons') imgDim = imgDim[category];
//         return { ...options, ...imgDim[mode] };
//     };

//     const onClick = (event) => {
//         const { current: chart } = chartRef;
//         if (!chart || filters.page === 'armor') return;

//         const elementAtEvent = getElementAtEvent(chart, event);
//         if (elementAtEvent.length > 0) {
//             const itemId = Object.keys(data)[elementAtEvent[0].index];
//             navigate(`/${filters.page}/${itemId}?f=${filters.faction}&p=${filters.patch.id}`);
//             window.scrollTo(0, 0);
//         }
//     };

//     const handleDrawImage = (chart) => {
//         const { ctx } = chart;
//         const chartHeight = chart.chartArea?.height;
//         const dataLength = Object.keys(data).length;
//         const step = (chartHeight - options.barSize * dataLength) / dataLength;
//         let yOffset = step / 2 + ((options.barSize - options.imageH) / 2);

//         ctx.textBaseline = "top";
//         ctx.save();
//         ctx.font = `${isDev ? '65px' : '16px'} CustomFont`;
//         const iconSize = isDev ? 50 : 20;
//         ctx.fillStyle = "#ffffff";
//         ctx.textAlign = "left";

//         Object.keys(data).forEach((key, i) => {
//             const image = images[key];
//             if (!image) return;

//             const { imageW, imageH, imageX } = getImageDimensions();
//             const imageY = i * (options.barSize + step) + yOffset;

//             const labelsY = imageY + getChartYOffset();
//             let labelsX = imageX + getChartXOffset();
//             const labelsPadding = isDev ? 35 : isMobile ? 8 : 15;

//             ctx.drawImage(image, imageX, imageY + (isDev ? 10 : 5), imageW, imageH);

//             const valuesRaw = data[key];

//             legendItems.forEach((item) => {
//                 const valueRaw = getValueRaw(item, valuesRaw, key);
//                 const valueFormatted = formatValue(item.name, valueRaw);

//                 if (!item.check) return;

//                 if (item.src) {
//                     let icon = item.src;
//                     if (item.name === 'Pick Rate Trend' && valueRaw < 0) icon = item.altSrc;
//                     ctx.drawImage(icon, labelsX, labelsY - iconSize / 10, iconSize, iconSize);
//                     labelsX += iconSize + iconSize / 10;
//                 }

//                 ctx.fillStyle = getValueColor(valueRaw);
//                 ctx.fillText(valueFormatted, labelsX, labelsY);
//                 labelsX += ctx.measureText(valueFormatted).width + labelsPadding;
//             });
//         });

//         ctx.restore();
//     };

//     const downloadChart = () => {
//         const { current: chart } = chartRef;
//         if (!chart) return;
//         const url = chart.toBase64Image();
//         const link = document.createElement("a");
//         link.href = url;
//         link.download = "chart.png";
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//     };

//     if (!imagesLoaded || !legendItems) return null;

//     return (
//         <>
//             {isDev && (
//                 <div className="text-small" onClick={downloadChart}>
//                     Download
//                 </div>
//             )}
//             {chartData ? (
//                 chartData.labels.length === 0 ? (
//                     <div className="empty-chart-text-wrapper">
//                         <div className="empty-chart-text">No Data Available</div>
//                     </div>
//                 ) : (
//                     <div style={{ width: "100%", height: `${chartHeight}px` }}>
//                         <div className="bar-chart-wrapper">
//                             <Bar
//                                 ref={chartRef}
//                                 data={chartData}
//                                 options={options}
//                                 redraw={true}
//                                 onClick={onClick}
//                                 plugins={[
//                                     segmentedBarPlugin,
//                                     {
//                                         beforeDraw: handleDrawImage,
//                                         resize: handleDrawImage,
//                                     },
//                                 ]}
//                             />
//                         </div>
//                     </div>
//                 )
//             ) : null}
//         </>
//     );
// };

// export default ImageChart;