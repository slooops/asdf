import { provideRouter } from "@angular/router";
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import { AccordionComponent } from "./accordion.component";
import { AvatarComponent } from "./avatar.component";
import { BreadcrumbComponent } from "./breadcrumb.component";
import { DividerComponent } from "./divider.component";
import { DropdownComponent } from "./dropdown.component";
import { FormComponent } from "./form.component";
import { ModalComponent } from "./modal.component";
import { ProgressComponent } from "./progress.component";
import { SkeletonComponent } from "./skeleton.component";
import { TableComponent } from "./table.component";
import { TagComponent } from "./tag.component";
import { ToastComponent } from "./toast.component";
import { TooltipComponent } from "./tooltip.component";
import { ButtonComponent } from "./button.component";
import TaskComponent from "./task.component";

const meta: Meta = {
  title: "Foundations/Orbit Library",
  parameters: { layout: "fullscreen" },
  decorators: [
    applicationConfig({ providers: [provideRouter([])] }),
    moduleMetadata({
      declarations: [TaskComponent],
      imports: [AccordionComponent, AvatarComponent, BreadcrumbComponent, ButtonComponent,
        DividerComponent, DropdownComponent, FormComponent, ModalComponent, ProgressComponent,
        SkeletonComponent, TableComponent, TagComponent, ToastComponent, TooltipComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj;

export const ReleaseDesk: Story = {
  render: () => ({
    props: {
      crumbs: [
        { label: "Orbit", link: "?path=/story/foundations-orbit--dashboard" },
        { label: "Release desk", link: "" },
      ],
      tracks: [{label: "Preview only", value: "preview"}, {label: "Release candidate", value: "rc"}],
      rows: [
        ["Design tokens", "Ready", "100%"],
        ["Core controls", "Review", "74%"],
        ["Documentation and examples", "In progress", "31%"],
      ],
      task: { id: "orbit-review", title: "Review release notes", state: "TASK_INBOX" },
    },
    template: `
      <main class="orbit-showcase orbit-library">
        <header class="orbit-hero">
          <p class="orbit-kicker">ASDF / COMPONENT SET 03</p>
          <h1>release desk<span>.</span></h1>
          <p>Navigation, data, and feedback in the same workspace.</p>
        </header>
        <section class="orbit-library-block orbit-stack">
          <asdf-breadcrumb [breadcrumbs]="crumbs"></asdf-breadcrumb>
          <div class="orbit-row">
            <asdf-avatar name="Orbit reviewer" status="online"></asdf-avatar>
            <asdf-tag label="Release candidate"></asdf-tag>
            <asdf-dropdown placeholder="Choose track" [items]="tracks"></asdf-dropdown>
            <asdf-tooltip text="Opens a sample confirmation dialog" position="bottom">
              <asdf-button label="Review release" [primary]="true" (onClick)="dialog.isOpen = true"></asdf-button>
            </asdf-tooltip>
          </div>
          <asdf-divider label="Release checks"></asdf-divider>
          <asdf-progress [progress]="74"></asdf-progress>
        </section>
        <div class="orbit-grid">
          <asdf-table title="Readiness by workstream" subtitle="Sample release data" [headers]="['Workstream', 'Status', 'Coverage']" [data]="rows"></asdf-table>
          <section class="orbit-stack orbit-library-side">
            <asdf-accordion title="Open review checklist" [showPlaceholder]="false">
              <app-task [task]="task"></app-task>
            </asdf-accordion>
            <asdf-toast message="Preview is ready to share." type="success" [persistent]="true"></asdf-toast>
            <asdf-skeleton variant="rect" height="3rem"></asdf-skeleton>
          </section>
        </div>
        <asdf-form></asdf-form>
        <asdf-modal #dialog title="Review this release?" [showPlaceholder]="false"
          (closeModal)="dialog.isOpen = false" (confirmAction)="dialog.isOpen = false">
          This is a preview of the confirmation state.
        </asdf-modal>
      </main>
    `,
  }),
};
