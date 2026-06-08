// src-tauri/src/lib.rs
mod plugins;
mod spotify;

use tauri::ActivationPolicy;

#[tauri::command]
async fn trigger_interaction(prompt: String) -> u16 {
    let status = spotify::send_prompt(&prompt).await.unwrap();
    status
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            #[cfg(target_os = "macos")]
            app.set_activation_policy(ActivationPolicy::Accessory);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            plugins::mac_rounded_corners::enable_rounded_corners,
            plugins::mac_rounded_corners::enable_modern_window_style,
            plugins::mac_rounded_corners::reposition_traffic_lights,
            trigger_interaction
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
