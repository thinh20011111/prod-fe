export const convertNumberToMoney = (number: number) => {
  return number.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
};

// 1900000 -> 1,900,000 ₫
export function formatCurrencyVietNamDong(number = 0) {
  // const formatter = new Intl.NumberFormat('en-US', {
  //   style: 'currency',
  //   currency: 'VND',
  //   minimumFractionDigits: 0
  // });

  // const formattedNumber = formatter.format(number);
  const formattedNumber = Number(number).toLocaleString();
  const formattedCurrency = `${formattedNumber}\u00A0₫`;

  return formattedCurrency;
}

export function toNumberHidden(number) {
  const numberStr = Number(number).toString();

  let result = '';

  if (numberStr.length === 4) {
    result = '?.' + numberStr.slice(1);
  } else if (numberStr.length === 5) {
    result = numberStr.slice(0, 1) + '?,' + numberStr.slice(2);
  } else if (numberStr.length === 6) {
    result = numberStr.slice(0, 1) + '??,' + numberStr.slice(3);
  } else if (numberStr.length === 7) {
    result = numberStr.slice(0, 1) + ',???,' + numberStr.slice(4);
  } else if (numberStr.length === 8) {
    result = numberStr.slice(0, 2) + ',???,' + numberStr.slice(5);
  }
  return result + ' ₫';
}

// formatNumberToKOrM(2000) - Result: "2k"
// formatNumberToKOrM(15000) - Result: "15k"
// formatNumberToKOrM(100000) - Result: "100k"
// formatNumberToKOrM(1500000) - Result: "1.5 triệu"
export function formatNumberToKOrM(number) {
  if (number >= 1000000) {
    const millions = Math.floor(number / 1000000);
    const remainingThousands = Math.floor((number % 1000000) / 1000);
    return (
      millions +
      '.' +
      (remainingThousands < 100 ? '0' : '') +
      (remainingThousands > 0 ? remainingThousands : '') +
      ' triệu'
    );
  } else if (number >= 1000) {
    return Math.floor(number / 1000) + 'k';
  }
  return number.toString() + 'đ';
}
