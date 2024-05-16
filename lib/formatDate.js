
import { format } from 'date-fns'
export const formatDate = () => {
	const currentDate = new Date(); // Get the current date
	const formattedDate = format(currentDate, 'MMMM - yyyy'); // Format the date to a more readable form

	return formattedDate;
};
