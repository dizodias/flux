export const formatCurrency = (value: number, currency: string = 'BRL') => {
  // Define the locales for supported currencies. Default to 'pt-BR' if currency is not recognized.
  const locales: Record<string, string> = { 
    BRL: 'pt-BR', 
    USD: 'en-US', 
    EUR: 'de-DE', 
    GBP: 'en-GB' 
  };

  return new Intl.NumberFormat(locales[currency] || 'pt-BR', {
    style: 'currency',
    currency: currency,
  }).format(value);
};

export const formatDate = (dateString: string | Date) => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date(dateString));
};