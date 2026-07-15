import { default as BaseCalendarView, BaseCalendarViewProps, CalendarWithHeaderViewProps, HeadingValueProps, SingleSelectionCalendarViewProps } from './BaseCalendarView';
import * as React from 'react';
export declare const DAY_CALENDAR_ROW_WIDTH = 7;
export declare const WEEKS_TO_DISPLAY = 6;
type DayViewProps = BaseCalendarViewProps & HeadingValueProps & SingleSelectionCalendarViewProps & CalendarWithHeaderViewProps;
declare class DayView extends BaseCalendarView<DayViewProps, any> {
    render(): React.JSX.Element;
}
export default DayView;
