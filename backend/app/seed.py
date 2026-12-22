import click
from flask.cli import with_appcontext
from app.extensions import db
from app.models import Problem


@click.command("seed")
@with_appcontext
def seed():
    seed_examples()


def seed_examples():
    examples = [
        ("Add two integers", "Print the sum of two space-separated integers.",
         "Math", [("2 3", "5"), ("-10 9", "-1"), ("0 0", "0")]),
        ("Reverse a line", "Read one line and print its characters in reverse order.",
         "Strings", [("code", "edoc"), ("AI", "IA"), ("a b", "b a")]),
        ("Distinct values", "Print the number of distinct space-separated integers in one line.",
         "Sets", [("1 2 2 3", "3"), ("4 4", "1"), ("-1 0 1", "3")])
    ]
    for title, description, tags, cases in examples:
        if not Problem.query.filter_by(title=title).first():
            db.session.add(Problem(title=title, description=description, difficulty="Easy",
                tags=tags, test_cases=[dict(input=i, expected_output=o) for i, o in cases]))
    db.session.commit()
