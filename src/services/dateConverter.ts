export default function formatIsoDateToReadable(isoDate: string): string {
    // Create a new Date object from the ISO string
    const date = new Date(isoDate);
  
    // Array of month names for formatting
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
  
    // Extract the day, month, and year from the date
    const day = date.getDate();
    const month = months[date.getMonth()]; // getMonth returns 0-indexed months
    const year = date.getFullYear();
  
    // Return formatted date as 'DD MMM YYYY'
    return `${day} ${month} ${year}`;
  }
  