use anyhow::{Context, Result, bail};
use cliclack::{log, spinner};
use std::path::Path;
use std::process::{Command, Stdio};

pub fn install_dependencies(package_manager: &str, project_dir: &Path) -> Result<()> {
    let spinner = spinner();
    spinner.start(format!(
        "Installing dependencies with '{package_manager}'..."
    ));

    let status = make_command(package_manager)
        .arg("install")
        .current_dir(project_dir)
        .stdout(Stdio::inherit())
        .stderr(Stdio::inherit())
        .stdin(Stdio::inherit())
        .status()
        .with_context(|| {
            format!("Failed to launch '{package_manager}'. Is it installed and on PATH?")
        })?;

    if status.success() {
        spinner.stop(format!("{package_manager} install complete"));
        log::success("Dependencies installed")?;
    } else {
        spinner.stop(format!("{package_manager} install failed"));
        bail!(
            "'{package_manager} install' exited with status {status}. \
             Check the output above for details."
        );
    }

    Ok(())
}

fn make_command(package_manager: &str) -> Command {
    if cfg!(target_os = "windows") {
        let mut cmd = Command::new("cmd");
        cmd.args(["/C", package_manager]);
        cmd
    } else {
        Command::new(package_manager)
    }
}
