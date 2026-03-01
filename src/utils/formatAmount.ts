export const formatAmount = (
    amount?: number | string,
    currencySymbol = '',
    decimalPlaces?: number
) => {
    if (!amount && amount !== 0) {
        return '-';
    }

    let num = Number(amount);
    let formatted: string;

    if (typeof decimalPlaces === 'number') {
        formatted = num.toFixed(decimalPlaces);
    } else {
        formatted = num.toString();
    }

    let [integer, decimal] = formatted.split('.');

    // Insert commas as thousand separators
    integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    // Combine the parts and add the currency symbol if provided
    return decimal !== undefined
        ? `${currencySymbol}${integer}.${decimal}`
        : `${currencySymbol}${integer}`;
};