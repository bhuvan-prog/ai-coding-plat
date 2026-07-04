from app.models.problem import Problem
from app.repositories.problem_repository import ProblemRepository


class ProblemService:

    @staticmethod
    def create(data):

        problem = Problem(
            title=data["title"],
            description=data["description"],
            difficulty=data["difficulty"],
            tags=data.get("tags"),
            starter_code=data.get("starter_code"),
            solution=data.get("solution"),
            test_cases=data.get("test_cases")
        )

        ProblemRepository.create(problem)

        return {
            "success": True,
            "message": "Problem Created"
        }, 201

    @staticmethod
    def get_all():

        problems = ProblemRepository.get_all()

        return [
            {
                "id": p.id,
                "title": p.title,
                "difficulty": p.difficulty,
                "tags": p.tags
            }
            for p in problems
        ], 200

    @staticmethod
    def get_by_id(problem_id):

        problem = ProblemRepository.get_by_id(problem_id)

        if not problem:
            return {
                "success": False,
                "message": "Problem not found"
            }, 404

        return {
            "id": problem.id,
            "title": problem.title,
            "description": problem.description,
            "difficulty": problem.difficulty,
            "tags": problem.tags,
            "starter_code": problem.starter_code,
            "solution": problem.solution,
            "test_cases": problem.test_cases
        }, 200

    @staticmethod
    def update(problem_id, data):

        problem = ProblemRepository.get_by_id(problem_id)

        if not problem:
            return {
                "success": False,
                "message": "Problem not found"
            }, 404

        problem.title = data["title"]
        problem.description = data["description"]
        problem.difficulty = data["difficulty"]
        problem.tags = data.get("tags")
        problem.starter_code = data.get("starter_code")
        problem.solution = data.get("solution")
        problem.test_cases = data.get("test_cases")

        ProblemRepository.update()

        return {
            "success": True,
            "message": "Problem Updated"
        }, 200

    @staticmethod
    def delete(problem_id):

        problem = ProblemRepository.get_by_id(problem_id)

        if not problem:
            return {
                "success": False,
                "message": "Problem not found"
            }, 404

        ProblemRepository.delete(problem)

        return {
            "success": True,
            "message": "Problem Deleted"
        }, 200