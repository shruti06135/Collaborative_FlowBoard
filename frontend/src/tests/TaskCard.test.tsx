import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TaskCard from "../components/TaskCard";
import type { Task } from "../types";
import type { DraggableProvided, DraggableRubric, DraggableStateSnapshot } from "@hello-pangea/dnd";
import type { ReactNode } from "react";
// Mock DnD
vi.mock("@hello-pangea/dnd", () => ({
  Draggable: ({ children }: { children: (provided: DraggableProvided, snapshot: DraggableStateSnapshot, rubric: DraggableRubric) => ReactNode }) =>
    children(
      {
        innerRef: vi.fn(),
        draggableProps: {
          "data-rfd-draggable-context-id": "test-context",
          "data-rfd-draggable-id": "test-task",
        },
        dragHandleProps: null,
      },
      {
        isDragging: false,
        isDropAnimating: false,
        isClone: false,
        dropAnimation: null,
        draggingOver: null,
        combineWith: null,
        combineTargetFor: null,
        mode: null,
      },
      {} as DraggableRubric
    ),
}));

describe("TaskCard", () => {
  const mockTask: Task = {
  id: "1",
  title: "Fix authentication race condition",
  description: "Testing description",
  priority: "High",
  category: "Bug",
  status: "todo",
  attachments: [],
  createdAt: "",
  updatedAt: "",
};

  it("renders task title", () => {
    render(
      <TaskCard
        task={mockTask}
        index={0}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByText(
        "Fix authentication race condition"
      )
    ).toBeInTheDocument();
  });

  it("renders task description", () => {
    render(
      <TaskCard
        task={mockTask}
        index={0}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByText(
        "Testing description"
      )
    ).toBeInTheDocument();
  });

  it("renders priority badge", () => {
    render(
      <TaskCard
        task={mockTask}
        index={0}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByText("High")
    ).toBeInTheDocument();
  });
});
