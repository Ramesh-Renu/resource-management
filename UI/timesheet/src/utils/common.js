export const getCurrentWeek = () => {
    const currentDate = new Date();
    const currentDayOfWeek = currentDate.getDay(); // Sunday is 0, Monday is 1, ..., Saturday is 6
    const difference = currentDayOfWeek - 1; // Assuming Monday is the first day of the week
    
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - difference);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // Adding 6 days to get the end of the week
    
    // Calculate week count
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1);
    const weekNumber = Math.ceil(((startOfWeek - startOfYear) / 86400000 + 1) / 7);
    
    return { startOfWeek, endOfWeek, weekNumber };      
};

export const formatDateToYYYYMMDD = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is zero-based
    const day = String(date.getDate()).padStart(2, '0');
  
    return `${year}-${month}-${day}`;
}