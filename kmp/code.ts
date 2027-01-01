// Example code for the panel under the story. It is written for this page, not taken from a client project.
type Sample = { id: string; file: string; lang: 'kotlin' | 'swift'; code: string };

const screen = `@Composable
fun RoomsScreen(repository: RoomRepository) {
    val rooms by produceState(emptyList<Room>()) {
        value = repository.availableRooms()
    }
    LazyColumn {
        items(rooms) { RoomRow(it) }
    }
}`;

export const samples: Sample[] = [
  {
    id: 'piece-shared',
    file: 'commonMain/RoomApi.kt',
    lang: 'kotlin',
    code: `class RoomApi(private val http: HttpClient) {

    @Throws(Exception::class)
    suspend fun rooms(): List<Room> =
        http.get("rooms").body()
}`,
  },
  {
    id: 'piece-android',
    file: 'androidApp/RoomRepository.kt',
    lang: 'kotlin',
    code: `class RoomRepository(private val api: RoomApi) {

    suspend fun availableRooms(): List<Room> =
        api.rooms().filter { it.available }
}`,
  },
  {
    id: 'piece-ios',
    file: 'iosApp/RoomRepository.swift',
    lang: 'swift',
    code: `struct RoomRepository {
    let api: RoomApi

    func availableRooms() async throws -> [Room] {
        try await api.rooms().filter { $0.available }
    }
}`,
  },
  {
    id: 'logic-shared',
    file: 'commonMain/RoomRepository.kt',
    lang: 'kotlin',
    code: `class RoomRepository(private val api: RoomApi) {

    @Throws(Exception::class)
    suspend fun availableRooms(): List<Room> =
        api.rooms().filter { it.available }
}`,
  },
  { id: 'logic-android', file: 'androidApp/RoomsScreen.kt', lang: 'kotlin', code: screen },
  {
    id: 'logic-ios',
    file: 'iosApp/RoomsView.swift',
    lang: 'swift',
    code: `struct RoomsView: View {
    let repository: RoomRepository
    @State private var rooms: [Room] = []
    @State private var failed = false

    var body: some View {
        List(rooms, id: \\.id) { RoomRow(room: $0) }
            .overlay { if failed { Text("Could not load rooms") } }
            .task {
                do { rooms = try await repository.availableRooms() }
                catch { failed = true }
            }
    }
}`,
  },
  { id: 'ui-shared', file: 'commonMain/RoomsScreen.kt', lang: 'kotlin', code: screen },
  {
    id: 'ui-android',
    file: 'androidApp/MainActivity.kt',
    lang: 'kotlin',
    code: `class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            RoomsScreen(createRepository())
        }
    }
}`,
  },
  {
    id: 'ui-ios',
    file: 'iosMain/MainViewController.kt',
    lang: 'kotlin',
    code: `fun MainViewController() =
    ComposeUIViewController {
        RoomsScreen(createRepository())
    }`,
  },
];
