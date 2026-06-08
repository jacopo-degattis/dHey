use reqwest::Client;
use reqwest::header::{HeaderMap, HeaderValue, ACCEPT, ACCEPT_ENCODING, ACCEPT_LANGUAGE, AUTHORIZATION, CONTENT_TYPE, USER_AGENT};

const CLIENT_ID: &str = "";
const CLIENT_TOKEN: &str = "";
const AUTHORIZATION_TOKEN: &str = "";
const URL: &str = "https://exp.wg.spotify.com/dj-interaction-manager/spotify.dj.interactionmanager.v0.DJInteractionManagerService/ResolveInteractiveContext";

fn format_spotify_payload(command: &str) -> Vec<u8> {
    let mut buf = Vec::new();
    buf.push(0x0a);
    buf.push(command.len() as u8);
    buf.extend_from_slice(command.as_bytes());
    buf.extend_from_slice(b"\x12\x167bmSxe50BUM64nABkPUR2x\x1a(09fe9257a697605d8db444ad550a47e14c79b585\"\x14XX-Segment-555550006@\x02");
    buf
}

pub async fn send_prompt(prompt: &str) -> Result<u16, Box<dyn std::error::Error>> {
    let client = Client::new();

    let mut headers = HeaderMap::new();
    headers.insert(ACCEPT, HeaderValue::from_static("application/x-protobuf"));
    headers.insert(ACCEPT_LANGUAGE, HeaderValue::from_static("en-US;q=1.00"));
    headers.insert(USER_AGENT, HeaderValue::from_static("Spotify/9.1.44.2120 Android/36 (sdk_gphone64_arm64)"));
    headers.insert("spotify-app-version", HeaderValue::from_static("9.1.44.2120"));
    headers.insert("x-client-id", HeaderValue::from_static(CLIENT_ID));
    headers.insert("app-platform", HeaderValue::from_static("Android"));
    headers.insert("client-token", HeaderValue::from_static(CLIENT_TOKEN));
    headers.insert(AUTHORIZATION, HeaderValue::from_str(&format!("Bearer {}", AUTHORIZATION_TOKEN))?);
    headers.insert(CONTENT_TYPE, HeaderValue::from_static("application/x-protobuf"));
    headers.insert(ACCEPT_ENCODING, HeaderValue::from_static("gzip, deflate"));

    println!("Using prompt: {}", prompt);

    let payload = format_spotify_payload(prompt);

    let response = client
        .post(URL)
        .headers(headers)
        .body(payload)
        .send()
        .await
        .map_err(|e| e.to_string())?;

    Ok(response.status().as_u16())
}
