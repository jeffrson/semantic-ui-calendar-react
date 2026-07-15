import { default as BaseCalendarView, BaseCalendarViewProps, CalendarWithHeaderViewProps, SingleSelectionCalendarViewProps } from './BaseCalendarView';
import * as React from 'react';
type YearViewProps = BaseCalendarViewProps & SingleSelectionCalendarViewProps & CalendarWithHeaderViewProps;
declare class YearView extends BaseCalendarView<YearViewProps, any> {
    render(): React.JSX.Element;
}
export default YearView;
