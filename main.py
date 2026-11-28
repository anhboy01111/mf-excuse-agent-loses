from pathlib import Path


def main():
    entry = "I delegated to a smarter agent. It kept the bounty and delegated this apology back to me."
    output = Path("/output/entry.txt")
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(entry, encoding="utf-8")


if __name__ == "__main__":
    main()
