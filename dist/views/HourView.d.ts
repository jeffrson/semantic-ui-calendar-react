import { default as BaseCalendarView, BaseCalendarViewProps, CalendarWithOptionalHeaderViewProps, SingleSelectionCalendarViewProps } from './BaseCalendarView';
import * as React from 'react';
type HourViewProps = BaseCalendarViewProps & SingleSelectionCalendarViewProps & CalendarWithOptionalHeaderViewProps;
declare class HourView extends BaseCalendarView<HourViewProps, any> {
    render(): React.JSX.Element;
}
export default HourView;
