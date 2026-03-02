import bcrypt from 'bcryptjs'

type Row = Record<string, any>

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

const mockCities: Row[] = [
  { id: '1', name: 'Springfield', image_url: '/images/springfield.jpg' },
  { id: '2', name: 'Shelbyville', image_url: '/images/shelbyville.jpg' },
]

// password: "password"
const passwordHash = bcrypt.hashSync('password', 10)

const mockStations: Row[] = [
  {
    id: 's1',
    branch_name: 'Main St. Station',
    branch_code: 'MAIN123',
    password_hash: passwordHash,
    city_id: '1',
    benzene_available: true,
    gas_available: true,
    updated_at: new Date().toISOString(),
  },
  {
    id: 's2',
    branch_name: 'East Side Station',
    branch_code: 'EAST456',
    password_hash: passwordHash,
    city_id: '1',
    benzene_available: false,
    gas_available: true,
    updated_at: new Date().toISOString(),
  },
  {
    id: 's3',
    branch_name: 'Shelbyville Central',
    branch_code: 'SHB789',
    password_hash: passwordHash,
    city_id: '2',
    benzene_available: true,
    gas_available: false,
    updated_at: new Date().toISOString(),
  },
]

const DB: Record<string, Row[]> = {
  cities: clone(mockCities),
  gas_stations: clone(mockStations),
}

class MockQuery {
  table: string
  selectCols?: string
  filters: Array<{ col: string; val: any }> = []
  orderBy?: string
  singleFlag = false
  isUpdate = false
  updatePayload: Record<string, any> | null = null

  constructor(table: string) {
    this.table = table
  }

  select(_cols?: string) {
    this.selectCols = _cols
    return this
  }

  eq(col: string, val: any) {
    this.filters.push({ col, val })
    return this
  }

  order(col: string) {
    this.orderBy = col
    return this
  }

  single() {
    this.singleFlag = true
    return this
  }

  update(payload: Record<string, any>) {
    this.isUpdate = true
    this.updatePayload = payload
    return this
  }

  then(resolve: (res: any) => void) {
    // Execute synchronously
    const tableData = DB[this.table] ?? []
    let result = clone(tableData)

    // Apply filters
    for (const f of this.filters) {
      result = result.filter((r) => r[f.col] === f.val)
    }

    // Order
    if (this.orderBy) {
      result = result.slice().sort((a, b) => {
        if (a[this.orderBy!] < b[this.orderBy!]) return -1
        if (a[this.orderBy!] > b[this.orderBy!]) return 1
        return 0
      })
    }

    // Update
    if (this.isUpdate && this.updatePayload) {
      // find by id filter
      const idFilter = this.filters.find((f) => f.col === 'id')
      if (idFilter) {
        const idx = DB[this.table].findIndex((r) => r.id === idFilter.val)
        if (idx !== -1) {
          DB[this.table][idx] = { ...DB[this.table][idx], ...this.updatePayload }
          result = [DB[this.table][idx]]
        } else {
          result = []
        }
      }
      resolve({ data: result, error: null })
      return
    }

    if (this.singleFlag) {
      resolve({ data: result[0] ?? null, error: null })
      return
    }

    resolve({ data: result, error: null })
  }
}

export function createMockClient() {
  return {
    from(table: string) {
      return new MockQuery(table)
    },
    // minimal auth shape used by middleware
    auth: {
      async getUser() {
        return { data: { user: null }, error: null }
      },
    },
  }
}

export default createMockClient
