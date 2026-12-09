// Tree-shaken ECharts build: only the chart types and components the platform
// uses. Loaded on demand by ChartContainer, so pages without charts never
// download it. Register new chart types here when a module needs them.
import * as echarts from "echarts/core";
import { BarChart, GaugeChart, LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";

echarts.use([BarChart, GaugeChart, LineChart, GridComponent, TooltipComponent, SVGRenderer]);

export { echarts };
export type { EChartsCoreOption as ChartOption } from "echarts/core";
