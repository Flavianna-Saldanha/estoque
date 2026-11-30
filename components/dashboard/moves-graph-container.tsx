import { dashboardService } from "@/services/dashboard";
import { MovesGraph } from "./moves-graph";
import { MoveGraphItem } from "@/types/dashboard";
import { formatDateToYYYYMMDD } from "@/lib/utils";

interface MovesGraphContainerProps {
    startDate?: string;
    endDate?: string;
}

export async function MovesGraphContainer({ startDate, endDate }: MovesGraphContainerProps) {
    const { data } = await dashboardService.getMovesGraph(startDate, endDate);

    const dataMap = new Map(data?.map(item => [item.date, item.totalValue]));
    const filledData: MoveGraphItem[] = [];

    const current = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');

    while (current <= end) {
				const dateStr = formatDateToYYYYMMDD(current);

        filledData.push({ date: dateStr, totalValue: dataMap.get(dateStr) || 0 });
        current.setDate(current.getDate() + 1);
    }

    return <MovesGraph data={filledData} />
}
