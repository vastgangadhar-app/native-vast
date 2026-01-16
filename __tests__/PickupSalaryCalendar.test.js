import React from 'react';
import { render } from '@testing-library/react-native';
import PickupSalaryCalendar from '../src/features/RadiantApp/CmsSalarySheet/PickupSalaryCalendar';

describe('PickupSalaryCalendar Screen', () => {
  it('renders calendar screen', () => {
    const { getByText } = render(<PickupSalaryCalendar />);
    expect(getByText(/January|February|March|April|May|June|July|August|September|October|November|December/)).toBeTruthy();
  });
});
