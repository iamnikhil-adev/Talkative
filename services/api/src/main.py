import os

from api.config import APP_VERSION, BUILD_NUMBER, app, logger
from api.routes_setup import setup_all_routes


def show_welcome():
    PURPLE = "\033[35m"
    CYAN = "\033[36m"
    RESET = "\033[0m"

    print("\n", flush=True)
    print(f"{PURPLE}", flush=True)
    print("   __        ____         __  _          ", flush=True)
    print("  / /_____ _/ / /______ _/ /_(_)   _____ ", flush=True)
    print(" / __/ __ `/ / //_/ __ `/ __/ / | / / _ \\", flush=True)
    print("/ /_/ /_/ / / ,< / /_/ / /_/ /| |/ /  __/", flush=True)
    print("\\__/\\__,_/_/_/|_|\\__,_/\\__/_/ |___/\\___/ ", flush=True)
    print(f"{RESET}", flush=True)
    print(f"{CYAN}       Talkative API {APP_VERSION}.{BUILD_NUMBER}", flush=True)
    print(f"{RESET}\n", flush=True)


def create_app():
    try:
        setup_all_routes(app)
        logger.info(f"Initialized Talkative API {APP_VERSION}.{BUILD_NUMBER}")
        return app
    except Exception as e:
        logger.error(f"Failed to initialize application: {e}", exc_info=True)
        raise


def get_server_config():
    return {
        "host": os.getenv("HOST", "0.0.0.0"),
        "port": int(os.getenv("PORT", "8000")),
        "debug": os.getenv("DEBUG", "False").lower() == "true",
    }


application = create_app()  # For Gunicorn

# Development server
if __name__ == "__main__":
    try:
        show_welcome()
        server_config = get_server_config()

        logger.info(
            f"Starting development server on {server_config['host']}:{server_config['port']}"
        )

        application.run(
            host=server_config["host"],
            port=server_config["port"],
            debug=server_config["debug"],
        )
    except Exception as e:
        logger.error(f"Failed to start development server: {e}", exc_info=True)
        exit(1)
