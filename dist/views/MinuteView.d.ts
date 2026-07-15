import { default as BaseCalendarView, BaseCalendarViewProps, CalendarWithOptionalHeaderViewProps, SingleSelectionCalendarViewProps } from './BaseCalendarView';
import * as React from 'react';
type MinuteViewProps = BaseCalendarViewProps & SingleSelectionCalendarViewProps & CalendarWithOptionalHeaderViewProps;
declare class MinuteView extends BaseCalendarView<MinuteViewProps, any> {
    render(): React.JSX.Element;
}
export default MinuteView;
