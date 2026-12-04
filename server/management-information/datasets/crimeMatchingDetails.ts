import { asSystem } from '@ministryofjustice/hmpps-rest-client'
import { Dataset, DatasetColumn, DatasetFilter, type DatasetQuery, DatasetResult } from '../dataset'
import CrimeMatchingClient from '../../data/crimeMatchingClient'
import { crimeMatchingDetailsDatasetSchema } from '../schemas/crimeMatchingDetailsDataset'
import DatasetDefaultQueries from '../datasetDefaultQueries'

class CrimeMatchingDetails implements Dataset {
  constructor(private readonly crimeMatchingApiClient: CrimeMatchingClient) {}

  readonly id = 'crime-matching-details'

  readonly title = 'Crime matching details'

  readonly description = 'A detailed list of crime matches'

  readonly filters: Array<DatasetFilter> = ['from', 'to', 'policeForceArea']

  readonly columns: Array<DatasetColumn> = [
    { key: 'quarter', heading: 'Quarter' },
    { key: 'batchIngestionDate', heading: 'Batch ingestion date', format: 'datetime' },
    { key: 'policeForceArea', heading: 'Police force area' },
    { key: 'batchId', heading: 'Batch ID' },
    { key: 'crimeReference', heading: 'Crime reference' },
    { key: 'crimeType', heading: 'Crime type' },
    { key: 'crimeDescription', heading: 'Crime description' },
    { key: 'emsId', heading: 'EMS ID' },
    { key: 'fullName', heading: 'Full name' },
  ]

  readonly defaultQuery = DatasetDefaultQueries.previousMonth

  async retrieve(username: string, query: DatasetQuery): Promise<DatasetResult> {
    const response = await this.crimeMatchingApiClient.getDataset(asSystem(username), this.id, query)
    const parsed = crimeMatchingDetailsDatasetSchema.parse(response)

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

export default CrimeMatchingDetails
