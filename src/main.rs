use cliclack::outro;
use std::env;

mod config;
mod installer;
mod prompts;
mod scaffold;

use crate::config::Config;

fn main() -> anyhow::Result<()> {
    // If arguments are provided, run in non-interactive mode.
    // Usage (positional):
    //   create-mantastack <name> [package_manager] [--no-install]
    let mut args = env::args().skip(1);

    let config: Config = if let Some(name) = args.next() {
        let package_manager = args.next().unwrap_or_else(|| "bun".to_string());

        // default to installing dependencies unless explicit no-install is passed
        let mut install = true;
        for a in args {
            if a == "--no-install" || a == "no" || a == "false" {
                install = false;
            }
        }

        Config {
            name,
            package_manager,
            install,
        }
    } else {
        prompts::run_prompts()?
    };

    scaffold::scaffold(&config)?;

    outro(format!(
        "Done! Run cd {} && {} run dev",
        config.name, config.package_manager
    ))?;

    Ok(())
}
