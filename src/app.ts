import {
    IgcDataChartCoreModule,
    IgcDataChartCategoryModule,
    IgcDataChartInteractivityModule,
    IgcDataChartAnnotationModule,
    IgcLegendModule,
    IgcNumericYAxisModule,
    CategoryTransitionInMode,
    IgcTimeXAxisModule,
    IgcLineSeriesModule,
    IgcSplineAreaSeriesModule,
    IgcSplineSeriesModule,
    IgcTimeAxisLabelFormatCollection,
    IgcSeriesCollection,
    IgcPointSeriesComponent,
} from '@infragistics/igniteui-webcomponents-charts';
import {
    IgcLegendComponent,
    IgcDataChartComponent,
    IgcSeriesComponent,
    IgcTimeXAxisComponent,
    IgcTimeAxisLabelFormatComponent,
    IgcCategoryXAxisComponent,
    IgcNumericYAxisComponent,
    IgcRangeAreaSeriesComponent,
    IgcSplineAreaSeriesComponent,
    IgcLineSeriesComponent,
    IgcSplineSeriesComponent,
    IgcDataToolTipLayerComponent,

} from '@infragistics/igniteui-webcomponents-charts';
import { DataTemplateMeasureInfo, DataTemplateRenderInfo, DateTimeFormatSpecifier, IgDataTemplate, IgcRectChangedEventArgs, InteractionState, LegendItemBadgeShape, ModuleManager, SortDescription, Visibility } from '@infragistics/igniteui-webcomponents-core';
import { DateTime } from 'luxon';

interface IForecastModel {
    JSDate: Date;
    LowerBaseline: number;
    UpperBaseline: number;
    High?: number | null;
    Low?: number | null;
    Value?: number | null;
}

ModuleManager.register(
    IgcDataChartCoreModule,
    IgcDataChartCategoryModule,
    IgcTimeXAxisModule,
    IgcNumericYAxisModule,
    IgcDataChartInteractivityModule,
    IgcDataChartAnnotationModule,
    IgcLegendModule,
    IgcLineSeriesModule
);

class App {
    public chart: IgcDataChartComponent;
    private legend: IgcLegendComponent;
    private yAxis: IgcNumericYAxisComponent;
    public startDate: Date = new Date();
    public endDate: Date = new Date();
    public metricData: any[] = [];
    public forecastModelData: any[] = [];
    public mappedModels: { [key: string]: IForecastModel[] } = {};
    constructor() {
        this.chart = null as any;
        this.legend = null as any;
        this.yAxis = null as any;
        this.startDate = new Date(2026,2, 8, 3, 25, 0);
        this.endDate = new Date(2026, 2, 8, 3, 55, 0);
        this.initialize();
    }

    private async initialize() {
        this.chart = document.getElementById('chart') as IgcDataChartComponent;
     //   this.chart.legend = legend;
        this.chart.isHorizontalZoomEnabled = true;
        this.chart.isVerticalZoomEnabled = true;
        this.yAxis = new IgcNumericYAxisComponent();
        this.yAxis.title = 'Metric Value';
        this.yAxis.titleAngle = 90;
        this.yAxis.titleLeftMargin = 10;
        this.yAxis.name = 'yAxis';
        this.yAxis.stroke = '#000';
        this.yAxis.minimumValue = 0;
        this.yAxis.formatLabel = (value) => { return new Intl.NumberFormat().format(value) },
            this.yAxis.majorStroke = 'transparent';
        this.chart.appendChild(this.yAxis);
        await this.loadData()
        this._bind();
    }
    async loadData() {
        this.metricData = [
            {
                chartDateTime: '2026-03-08T06:33.00Z',
                JSDate: new Date(2026, 2, 8, 1, 33, 0),
                status: 3,
                value: 7,
                testFlags: "000000"
            },
            {
                chartDateTime: '2026-03-08T06:43.00Z',
                JSDate: new Date(2026, 2, 8, 1, 43, 0),
                status: 3,
                value: 6,
                testFlags: "000000"
            }
        ];
        this.forecastModelData = [
            {
                DateTime: '2026-03-08T01:30:00',
                Forecast: {
                    Lower: 1,
                    Upper: 133.49999999999994,
                    Models: [{
                        High: 120.8514107429953,
                        Low: 0,
                        Name: 'P',
                        Value: 51.32582225494778
                    },
                    {
                        High: 11.979492,
                        Low: 0,
                        Name: 'NP',
                        Value: 4.7798147
                    }]
                }
            },
            {
                DateTime: "2026-03-08T01:40:00",
                Forecast: {
                    Lower: 1,
                    Upper: 133.49999999999994,
                    Models: [{
                        High: 120.5246262053913,
                        Low: 0,
                        Name: 'P',
                        Value: 51.336937175063234
                    },
                    {
                        High: 11.520082,
                        Low: 0,
                        Name: 'NP',
                        Value: 4.602043
                    }]
                }

            }
        ];
        this.mapForecastModels();

        
    }
    private createMetricDataSeries(dataSource: any, showXAxis: boolean, animate: boolean) {
        const xAxis = new IgcTimeXAxisComponent();
        xAxis.name = "METRICDATA"
        // xAxis.labelFormats = this.xAxisFormats();
        xAxis.dateTimeMemberPath = 'JSDate';
        xAxis.minimumValue = this.startDate;
        xAxis.maximumValue = this.endDate;
        xAxis.useEnhancedIntervalManagement = true;
        console.log('xAxis METRICDATA - minimumValue:', this.startDate.toISOString());
        console.log('xAxis METRICDATA - maximumValue:', this.endDate.toISOString());
        xAxis.dataSource = dataSource;
        xAxis.labelVisibility = showXAxis ? Visibility.Visible: Visibility.Collapsed;
        this.chart.appendChild(xAxis);
        console.log('xAxis METRICDATA added to Chart');

        var series = new IgcLineSeriesComponent();
        series.name = "METRICDATA";
        series.xAxis = xAxis;
        series.yAxis = this.yAxis;
        series.valueMemberPath = 'value';
        series.markerBrush = 'gray';
        series.markerOutline = 'transparent';
        series.thickness = 1;
        series.showDefaultTooltip = false;
        series.brush = 'gray';
        series.outline = "transparent";
        series.title = "Actual Metric Values";
        series.legendItemBadgeShape = LegendItemBadgeShape.Square;
        series.dataSource = dataSource;
        if (animate) {
            series.isTransitionInEnabled = true;
            series.transitionInDuration = 1000;
            series.transitionInMode = CategoryTransitionInMode.SweepFromLeft;
        }
        return series;
    }
    private createNeuralProphetSeries(dataSource: any, showXAxis: boolean, animate: boolean) {
        const xAxis = new IgcTimeXAxisComponent();
        xAxis.name = "NEURALPROPHET";
        xAxis.dateTimeMemberPath = 'JSDate';
        xAxis.minimumValue = this.startDate;
        xAxis.maximumValue = this.endDate;
        console.log('xAxis NEURALPROPHET - minimumValue:', this.startDate.toISOString());
        console.log('xAxis NEURALPROPHET - maximumValue:', this.endDate.toISOString());
        xAxis.labelVisibility = showXAxis ? Visibility.Visible : Visibility.Collapsed;
        xAxis.dataSource = dataSource;
        this.chart.appendChild(xAxis);
        console.log('xAxis NEURALPROPHET added to Chart');

        const series = new IgcRangeAreaSeriesComponent();
        series.highMemberPath = 'High';
        series.lowMemberPath = 'Low';
        series.xAxis = xAxis;
        series.yAxis = this.yAxis;
        series.name = "NEURALPROPHET";
        series.brush = "yellow";
        series.areaFillOpacity = 0.2;
        series.outline = "yellow";
        series.showDefaultTooltip = false,
        series.legendItemBadgeShape = LegendItemBadgeShape.Square;
        series.title = "Neural Prophet Forecast"
        series.dataSource = dataSource;
        if (animate) {
            series.isTransitionInEnabled = true;
            series.transitionInDuration = 1000;
            series.transitionInMode = CategoryTransitionInMode.SweepFromLeft;
        }
        return series;

    }

    mapForecastModels() {
        // set each dateTime as a JSDate
        this.forecastModelData.forEach((d) => d.JSDate = DateTime.fromISO(d.DateTime).toJSDate());

        // Reusable function to map models
        const mapModel = (modelName: string) =>
            this.forecastModelData.map(item => {
                const model = item.Forecast.Models.find((m: any) => m.Name === modelName);
                return {
                    JSDate: item.JSDate,
                    LowerBaseline: item.Forecast.Lower,
                    UpperBaseline: item.Forecast.Upper,
                    High: model?.High ?? null,
                    Low: model?.Low ?? null,
                    Value: model?.Value ?? null
                } as IForecastModel;
            });

        this.mappedModels = {
            'P': mapModel('P'),
            'NP': mapModel('NP'),
            'UPPERLOWER': this.forecastModelData.map(item => ({
                JSDate: item.JSDate,
                LowerBaseline: item.Forecast.Lower,
                UpperBaseline: item.Forecast.Upper
            }) as IForecastModel)
        };
    }
    _bind() {
      //  this.chart.appendChild(this.createMetricDataSeries(this.metricData, false, true));
        const npSeries = this.createNeuralProphetSeries(this.mappedModels['NP'], true, true);
        console.log('adding NUEROPROPHET series');
        this.chart.appendChild(npSeries);
        console.log('added NUEROPROPHET series');

    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
