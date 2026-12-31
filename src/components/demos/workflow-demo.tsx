"use client";

import { KeyRound, Laptop, Mail, MoreHorizontal, Plus, UserCheck, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, type ReactNode } from "react";
import {
  Avatar,
  Bar,
  Button,
  Check,
  Collapse,
  Menu,
  Popover,
  Stage,
  Window,
  type Act,
} from "@/components/stageshow/kit";
import "./workflow-demo.css";

// SweetHawk case study hero: an admin adds onboarding tasks to a workflow
// that runs inside a Zendesk ticket, publishes it, and the manager approves
// from the ticket. The tasks tick off and the ticket records the result.

type S = {
  menu: boolean;
  tasks: boolean;
  published: boolean;
  asked: boolean;
  approved: boolean;
  done: number;
  logged: boolean;
};

const START: S = {
  menu: false,
  tasks: false,
  published: false,
  asked: false,
  approved: false,
  done: 0,
  logged: false,
};

const POSTER: S = { ...START, tasks: true, published: true, asked: true, approved: true, done: 3, logged: true };

const TASKS = [
  { label: "Laptop", icon: Laptop },
  { label: "Accounts", icon: KeyRound },
  { label: "Welcome email", icon: Mail },
];

const REST = { wide: { x: 640, y: 180 }, compact: { x: 300, y: 250 } };

async function script(a: Act<S>) {
  await a.wait(700);

  // Add a step under the approval
  a.mark("add");
  await a.click("plus");
  await a.set({ menu: true });
  await a.wait(450);
  await a.move("mi-tasks");
  await a.wait(250);
  await a.click();
  await a.set({ menu: false });
  await a.wait(120);
  await a.set({ tasks: true });
  await a.wait(900);

  // Publish; the workflow starts on the open ticket and asks for approval
  a.mark("publish");
  await a.click({ at: "publish", x: 0.82, y: 0.75 });
  await a.set({ published: true });
  await a.wait(500);
  await a.set({ asked: true });
  await a.wait(900);

  // The manager approves inside the ticket
  a.mark("approve");
  await a.click({ at: "approve", x: 0.84, y: 0.75 });
  await a.set({ approved: true });
  await a.wait(600);

  // The tasks run and the ticket records them
  a.mark("run");
  for (let i = 1; i <= TASKS.length; i++) {
    await a.set({ done: i });
    await a.wait(380);
  }
  await a.set({ logged: true });
  await a.move("rest");
  await a.wait(2400);
}

function Node({
  target,
  icon,
  title,
  status,
  children,
  className,
  show = true,
}: {
  show?: boolean;
  target: string;
  icon: ReactNode;
  title: string;
  status?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`wf-node${className ? ` ${className}` : ""}`} data-target={target} data-in={show || undefined}>
      <div className="wf-node__head">
        <span className="wf-node__icon">{icon}</span>
        <span className="wf-node__title">{title}</span>
        {/* The slot is always there, so the title never reflows when a status arrives */}
        <span className="wf-node__status">
          <span className="wf-node__more" data-out={status ? true : undefined}>
            <MoreHorizontal size={14} />
          </span>
          <span className="wf-node__state" data-in={status ? true : undefined}>
            {status}
          </span>
        </span>
      </div>
      {children}
    </div>
  );
}

export function WorkflowDemo() {
  const { resolvedTheme } = useTheme();
  // next-themes only knows the theme after mount
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => setTheme(resolvedTheme === "dark" ? "dark" : "light"), [resolvedTheme]);

  return (
    <Stage<S>
      width={720}
      height={400}
      compact={{ below: 520, width: 358, height: 342 }}
      initial={START}
      poster={POSTER}
      script={script}
      play="once"
      theme={theme}
      accent="#0f766e"
      cursor={{ at: REST }}
      className="wf"
    >
      {(s, rect, layout) => {
        return (
          <>
            <Window
              className="wf-window"
              title="Employee onboarding"
              toolbar={
                <Button
                  size="small"
                  variant={s.published ? "secondary" : "primary"}
                  icon={s.published ? <Check on size={12} /> : undefined}
                  data-target="publish"
                  data-cursor="pointer"
                >
                  {s.published ? "Published" : "Publish"}
                </Button>
              }
              sidebar={
                layout === "wide" ? (
                  <div className="wf-side">
                    {[64, 82, 56, 70, 48].map((w, i) => (
                      <div key={i} className="wf-side__row" data-selected={i === 1 || undefined}>
                        <Bar w={12} h={12} r={3} tone={i === 1 ? 4 : 2} />
                        <Bar w={w} h={6} tone={i === 1 ? 4 : 2} />
                      </div>
                    ))}
                  </div>
                ) : undefined
              }
              sidebarWidth={132}
            >
              <div className="wf-canvas">
                <Node target="n-trigger" icon={<Zap size={14} />} title="New hire ticket" />
                <span className="wf-stem wf-stem--1" />
                <span className="wf-stem wf-stem--2" data-in={s.tasks || undefined} />
                <Node
                  target="n-approval"
                  className="wf-approval"
                  icon={<UserCheck size={14} />}
                  title="Manager approval"
                  status={
                    layout === "compact" && s.asked ? (
                      <Button
                        size="small"
                        variant={s.approved ? "secondary" : "primary"}
                        data-target="approve"
                        data-cursor="pointer"
                      >
                        {s.approved ? "Approved" : "Approve"}
                      </Button>
                    ) : s.published ? (
                      <Check on={s.approved} pending={!s.approved} size={14} />
                    ) : null
                  }
                />
                <span className="wf-plus" data-target="plus" data-cursor="pointer" data-gone={s.tasks || undefined}>
                  <Plus size={14} />
                </span>
                <Node
                  target="n-tasks"
                  className="wf-tasks"
                  icon={<Laptop size={14} />}
                  title="Onboarding tasks"
                  show={s.tasks}
                >
                  <div className="wf-task-list">
                    {TASKS.map((t, i) => (
                      <div key={t.label} className="wf-task">
                        <t.icon size={14} />
                        <span>{t.label}</span>
                        <Check on={s.done > i} pending={s.approved && s.done === i} size={14} />
                      </div>
                    ))}
                  </div>
                </Node>
              </div>
            </Window>

            <Popover
              show={s.menu}
              className="wf-menu"
              origin={layout === "compact" ? "top right" : "top left"}
              style={{
                // On a phone the menu opens leftward so it keeps a gutter from the edge
                left: layout === "compact" ? rect("plus").x - 158 : rect("plus").x + rect("plus").width + 8,
                top: rect("plus").y - 4,
              }}
            >
              <Menu
                items={["Create tasks", "Send email", "Update ticket"]}
                targets={["mi-tasks", undefined, undefined]}
              />
            </Popover>

            {layout === "wide" && (
            <div className="wf-ticket">
              <div className="wf-ticket__head">
                <span className="wf-ticket__tag">#4821 · Onboarding</span>
                <span className="wf-ticket__title">New hire: Priya Sharma</span>
                <span className="wf-ticket__sub">Designer · starts Monday</span>
              </div>
              <Collapse open={s.asked} reveal="drop">
                <div className="wf-ticket__row">
                  <Avatar name="Alex Chen" size={24} ring={s.approved ? "confirmed" : "waiting"} />
                  <span className="wf-ticket__who">Alex Chen</span>
                  <Button
                    size="small"
                    variant={s.approved ? "secondary" : "primary"}
                    data-target="approve"
                    data-cursor="pointer"
                  >
                    {s.approved ? "Approved" : "Approve"}
                  </Button>
                </div>
              </Collapse>
              <Collapse open={s.logged} reveal="drop">
                <div className="wf-ticket__log">
                  <span className="wf-ticket__mark">
                    <Check on size={14} />
                  </span>
                  <span>3 tasks created</span>
                </div>
              </Collapse>
            </div>
            )}

            <span data-target="rest" style={{ position: "absolute", left: REST[layout].x, top: REST[layout].y }} />
          </>
        );
      }}
    </Stage>
  );
}
