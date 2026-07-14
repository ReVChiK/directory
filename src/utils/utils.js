const month = {
  1: "январь",
  2: "февраль",
  3: "март",
  4: "апрель",
  5: "май",
  6: "июнь",
  7: "июль",
  8: "август",
  9: "сентябрь",
  10: "октябрь",
  11: "ноябрь",
  12: "декабрь",
};

export function ConvertDate(date, sliter) {
  const dateArr = date.split(sliter);

  return `${CamelCase(month[parseInt(dateArr[1])])} ${StringSlicer(dateArr[2], 0, 2)}, ${dateArr[0]}`;
}

function CamelCase(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function StringSlicer(string, start, end) {
  return string.slice(start, end);
}
