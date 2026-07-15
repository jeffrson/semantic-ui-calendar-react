import * as React from 'react';
import { Table } from 'semantic-ui-react';

interface CalendarProps {
  /** Table content. */
  children: React.ReactNode[];
  /** Whether to outline the calendar on focus. */
  outlineOnFocus: boolean;
  /** Picker width (any value that `style.width` can take). */
  pickerWidth?: string;
  /** Style object for picker. */
  pickerStyle?: object;
}

const Calendar = React.forwardRef<HTMLTableElement, CalendarProps>(
  ({ children, outlineOnFocus, pickerWidth = '100%', pickerStyle, ...rest }, ref) => {
    const style = {
      width: pickerWidth,
      minWidth: '22em',
      // Prevent poped up picker from beeing outlined on focus.
      // Inline picker should be outlined when in focus.
      outline: outlineOnFocus ? undefined : 'none',
      ...pickerStyle,
    };

    return (
      <Table
        ref={ref}
        style={style}
        unstackable
        celled
        {...rest}
        textAlign='center'>
        { children }
      </Table>
    );
  },
);

Calendar.displayName = 'Calendar';

export default Calendar;
