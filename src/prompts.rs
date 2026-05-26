use crate::config::Config;
use cliclack::{confirm, input, intro, outro, select};
use console::style;

pub fn run_prompts() -> anyhow::Result<Config> {
    intro(style(" Welcome to Mantastack").on_blue().white())?;

    let name: String = input("What is your project name?")
        .placeholder("my-app")
        .validate(|v: &String| {
            if v.is_empty() {
                Err("Project name cannot be empty")
            } else if v.contains(' ') {
                Err("Project name cannot contain spaces")
            } else {
                Ok(())
            }
        })
        .interact()?;

    let package_manager: String = select("Which package manager do you want to use?")
        .items(&[
            ("bun", "Bun", "fast all-in-one"),
            ("pnpm", "pnpm", "efficient disk usage"),
            ("npm", "npm", "classic"),
        ])
        .interact()?
        .to_string();

    let install = confirm("Install dependencies now?")
        .initial_value(true)
        .interact()?;

    outro(format!(
        "Config ready! Scaffolding {}...",
        style(&name).blue()
    ))?;

    Ok(Config {
        name,
        package_manager,
        install,
    })
}
