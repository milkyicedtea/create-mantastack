use std::path::{Path, PathBuf};

use crate::config::Config;
use crate::installer;
use anyhow::{Context, Result};
use cliclack::log;
use fs_extra::dir;
use fs_extra::dir::CopyOptions;

const TEMPLATE_DIR: &str = "template";

pub fn scaffold(config: &Config) -> Result<()> {
    let dest = PathBuf::from(&config.name);

    ensure_dest_is_fresh(&dest)?;

    copy_template(&dest)?;

    set_project_name(&dest, &config.name)?;

    if config.install {
        installer::install_dependencies(&config.package_manager, &dest)?;
    }

    Ok(())
}

fn ensure_dest_is_fresh(dest: &Path) -> Result<()> {
    if dest.exists() {
        anyhow::bail!(
            "Directory '{dest:?}' already exists. Please choose a different project name."
        );
    }
    std::fs::create_dir_all(dest)
        .with_context(|| format!("Failed to create directory '{dest:?}'"))?;
    Ok(())
}

fn copy_template(dest: &Path) -> Result<()> {
    let src = PathBuf::from(TEMPLATE_DIR);
    log::step(format!("Copying '{dest:?}'"))?;

    let options = CopyOptions {
        content_only: true,
        overwrite: true,
        skip_exist: false,
        ..Default::default()
    };

    dir::copy(&src, dest, &options)
        .with_context(|| format!("Failed to copy template from '{src:?}'"))?;

    Ok(())
}

fn set_project_name(dest: &Path, name: &str) -> Result<()> {
    let pkg_path = dest.join("package.json");
    let text = std::fs::read_to_string(&pkg_path)
        .with_context(|| format!("Failed to read '{pkg_path:?}'"))?;
    let updated = text.replace("\"name\": \"template\"", &format!("\"name\": \"{name}\""));
    std::fs::write(&pkg_path, updated)?;
    Ok(())
}
