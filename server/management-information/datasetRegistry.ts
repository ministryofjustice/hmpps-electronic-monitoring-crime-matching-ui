import CrimeMatchingClient from '../data/crimeMatchingClient'
import type { Dataset } from './dataset'
import CrimesSubmissionSummary from './datasets/crimesSubmissionSummary'
import ZeroPrecisionCrimeMatches from './datasets/zeroPrecisionCrimeMatches'
import FailedCrimeSubmissions from './datasets/failedCrimeSubmissions'
import CrimeMatchingResultSummary from './datasets/crimeMatchingResultSummary'
import CrimeMatchingDetails from './datasets/crimeMatchingDetails'
import ZeroReturnBatches from './datasets/zeroReturnBatches'

class DatasetRegistry {
  private readonly datasets = new Map<string, Dataset>()

  constructor(datasets: Dataset[] = []) {
    datasets.forEach(dataset => this.register(dataset))
  }

  register(dataset: Dataset): void {
    if (this.datasets.has(dataset.id)) {
      throw new Error(`Dataset already registered: ${dataset.id}`)
    }

    this.datasets.set(dataset.id, dataset)
  }

  get(id: string): Dataset | undefined {
    return this.datasets.get(id)
  }

  getAll(): Dataset[] {
    return Array.from(this.datasets.values())
  }

  static create(crimeMatchingApiClient: CrimeMatchingClient): DatasetRegistry {
    return new DatasetRegistry([
      new CrimeMatchingDetails(crimeMatchingApiClient),
      new CrimeMatchingResultSummary(crimeMatchingApiClient),
      new CrimesSubmissionSummary(crimeMatchingApiClient),
      new FailedCrimeSubmissions(crimeMatchingApiClient),
      new ZeroPrecisionCrimeMatches(crimeMatchingApiClient),
      new ZeroReturnBatches(crimeMatchingApiClient),
    ])
  }
}

export default DatasetRegistry
