import type { DatasetQuery } from './dataset'
import { formatDateTime } from '../utils/date'

class DatasetDefaultQueries {
  static currentDay(): DatasetQuery {
    const today = formatDateTime(new Date().toISOString(), 'DD/MM/YYYY')

    return {
      from: today,
      to: today,
    }
  }

  static previousMonth(): DatasetQuery {
    const now = new Date()

    const firstDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))

    const lastDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0))

    return {
      from: formatDateTime(firstDay.toISOString(), 'DD/MM/YYYY'),
      to: formatDateTime(lastDay.toISOString(), 'DD/MM/YYYY'),
    }
  }
}

export default DatasetDefaultQueries
