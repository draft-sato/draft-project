import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const formatDate = (date: string | undefined, format: string) => {
  if (!date) return "";
  return dayjs(date).tz("Asia/Tokyo").format(format);
};
