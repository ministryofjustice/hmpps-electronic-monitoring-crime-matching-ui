import { asSystem } from '@ministryofjustice/hmpps-rest-client'
import { Dataset, DatasetColumn, DatasetFilter, DatasetQuery } from '../dataset'
import CrimeMatchingClient from '../../data/crimeMatchingClient'
import DatasetDefaultQueries from '../datasetDefaultQueries'
import { zeroReturnBatchesDatasetSchema } from '../schemas/zeroReturnBatchesDataset'

class ZeroReturnBatches implements Dataset {
  constructor(private readonly crimeMatchingApiClient: CrimeMatchingClient) {}

  readonly id = 'zero-return-batches'

  readonly title = 'Zero return batches'

  readonly description = 'Batches with no crime matches'

  readonly filters: DatasetFilter[] = ['from', 'to']

  readonly columns: Array<DatasetColumn> = [
    { key: 'policeForceArea', heading: 'Police force area' },
    { key: 'batchId', heading: 'Batch ID' },
  ]

  readonly defaultQuery = DatasetDefaultQueries.currentDay

  async retrieve(username: string, query: DatasetQuery) {
    const response = await this.crimeMatchingApiClient.getDataset(asSystem(username), this.id, query)
    const parsed = zeroReturnBatchesDatasetSchema.parse(response)

    return {
      rows: parsed.data,
      pagination: {
        pageCount: parsed.pageCount,
        pageNumber: parsed.pageNumber,
        pageSize: parsed.pageSize,
      },
    }
  }
}

export default ZeroReturnBatches
