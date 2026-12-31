import { Mail, MailOpen, RotateCcw, Trash2 } from "lucide-react";
import { defaultTheme, useContent } from "../../context/ContentContext";
import { SERVICE_ICON_NAMES } from "../Services";
import {
  AddItemButton,
  AdminCard,
  ImagePickerField,
  ListItemToolbar,
  SelectField,
  TextAreaField,
  TextField,
  arrayHelpers,
} from "./AdminFields";

export function SiteAndNavEditor() {
  const { content, updateSection } = useContent();
  const { site, nav, socials, footer } = content;

  const updateSite = (patch) => updateSection("site", (prev) => ({ ...prev, ...patch }));
  const updateNavLinks = (fn) =>
    updateSection("nav", (prev) => ({ ...prev, links: fn(prev.links) }));
  const updateSocials = (fn) => updateSection("socials", (prev) => fn(prev));
  const updateFooter = (patch) =>
    updateSection("footer", (prev) => ({ ...prev, ...patch }));

  return (
    <div className="space-y-6">
      <AdminCard
        title="Site Identity & Contact Details"
        subtitle="Controls your name, logo, email, phone, location, and primary CTA button."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Full Name"
            value={site.name}
            onChange={(v) => updateSite({ name: v })}
          />
          <TextField
            label="Navbar Logo Text"
            value={site.logoText}
            onChange={(v) => updateSite({ logoText: v })}
          />
          <TextField
            label="Role"
            value={site.role}
            onChange={(v) => updateSite({ role: v })}
          />
          <TextField
            label="Education"
            value={site.education}
            onChange={(v) => updateSite({ education: v })}
          />
          <TextField
            label="Email"
            type="email"
            value={site.email}
            onChange={(v) => updateSite({ email: v })}
          />
          <TextField
            label="Phone"
            value={site.phone}
            onChange={(v) => updateSite({ phone: v })}
          />
          <TextField
            label="Location"
            value={site.location}
            onChange={(v) => updateSite({ location: v })}
          />
          <TextField
            label="Navbar CTA Label"
            value={site.ctaLabel}
            onChange={(v) => updateSite({ ctaLabel: v })}
          />
          <TextField
            label="Navbar CTA Link"
            value={site.ctaHref}
            onChange={(v) => updateSite({ ctaHref: v })}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Navigation Links"
        subtitle="Add, reorder, or rename links shown in the sticky navbar."
        action={
          <AddItemButton
            label="Add Link"
            onClick={() =>
              updateNavLinks((links) => [
                ...links,
                { label: "New Link", href: "#home" },
              ])
            }
          />
        }
      >
        <div className="space-y-4">
          {nav.links.map((link, idx) => (
            <div
              key={`${link.href}-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={nav.links.length}
                title={link.label || "Nav Item"}
                onMoveUp={() =>
                  updateNavLinks((links) => arrayHelpers.move(links, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateNavLinks((links) => arrayHelpers.move(links, idx, idx + 1))
                }
                onDelete={() =>
                  updateNavLinks((links) => arrayHelpers.removeAt(links, idx))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Label"
                  value={link.label}
                  onChange={(v) =>
                    updateNavLinks((links) =>
                      arrayHelpers.updateAt(links, idx, { label: v })
                    )
                  }
                />
                <TextField
                  label="Href (#section or URL)"
                  value={link.href}
                  onChange={(v) =>
                    updateNavLinks((links) =>
                      arrayHelpers.updateAt(links, idx, { href: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Social Links"
        subtitle="Displayed inside the Contact section."
        action={
          <AddItemButton
            label="Add Social"
            onClick={() =>
              updateSocials((list) => [...list, { label: "Dribbble", url: "#" }])
            }
          />
        }
      >
        <div className="space-y-4">
          {socials.map((social, idx) => (
            <div
              key={`${social.label}-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={socials.length}
                title={social.label || "Social"}
                onMoveUp={() =>
                  updateSocials((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateSocials((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateSocials((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Platform Name"
                  value={social.label}
                  onChange={(v) =>
                    updateSocials((list) =>
                      arrayHelpers.updateAt(list, idx, { label: v })
                    )
                  }
                />
                <TextField
                  label="Profile URL"
                  value={social.url}
                  onChange={(v) =>
                    updateSocials((list) =>
                      arrayHelpers.updateAt(list, idx, { url: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Footer Copy">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Copyright Text"
            value={footer.copyright}
            onChange={(v) => updateFooter({ copyright: v })}
          />
          <TextField
            label="Secondary Note"
            value={footer.note}
            onChange={(v) => updateFooter({ note: v })}
          />
          <TextField
            label="Admin Button Label"
            value={footer.adminLabel}
            onChange={(v) => updateFooter({ adminLabel: v })}
          />
          <TextField
            label="Back To Top Label"
            value={footer.backToTopLabel}
            onChange={(v) => updateFooter({ backToTopLabel: v })}
          />
        </div>
      </AdminCard>
    </div>
  );
}

export function HeroAndToolsEditor() {
  const { content, updateSection } = useContent();
  const { hero, toolsSection } = content;

  const updateHero = (patch) => updateSection("hero", (prev) => ({ ...prev, ...patch }));
  const updateSpecialties = (fn) =>
    updateSection("hero", (prev) => ({ ...prev, specialties: fn(prev.specialties) }));
  const updateTools = (fn) =>
    updateSection("toolsSection", (prev) => ({ ...prev, tools: fn(prev.tools) }));

  return (
    <div className="space-y-6">
      <AdminCard
        title="Hero Section"
        subtitle="Main headline, tagline, portrait image, and description."
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={hero.eyebrow}
              onChange={(v) => updateHero({ eyebrow: v })}
            />
            <TextField
              label="Main Headline"
              value={hero.title}
              onChange={(v) => updateHero({ title: v })}
            />
          </div>
          <TextField
            label="Tagline"
            value={hero.tagline}
            onChange={(v) => updateHero({ tagline: v })}
          />
          <TextAreaField
            label="Description"
            value={hero.description}
            onChange={(v) => updateHero({ description: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Hero CTA Label"
              value={hero.ctaLabel}
              onChange={(v) => updateHero({ ctaLabel: v })}
            />
            <TextField
              label="Hero CTA Link"
              value={hero.ctaHref}
              onChange={(v) => updateHero({ ctaHref: v })}
            />
          </div>
          <ImagePickerField
            label="Hero Portrait Image"
            value={hero.image}
            onChange={(v) => updateHero({ image: v })}
          />
          <TextField
            label="Portrait Alt Text"
            value={hero.imageAlt}
            onChange={(v) => updateHero({ imageAlt: v })}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Hero Specialties (#01 – #04)"
        action={
          <AddItemButton
            label="Add Specialty"
            onClick={() =>
              updateSpecialties((list) => [
                ...list,
                { number: `#0${list.length + 1}`, label: "New Specialty" },
              ])
            }
          />
        }
      >
        <div className="space-y-4">
          {hero.specialties.map((item, idx) => (
            <div
              key={`${item.number}-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={hero.specialties.length}
                title={item.label || "Specialty"}
                onMoveUp={() =>
                  updateSpecialties((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateSpecialties((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateSpecialties((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <TextField
                  label="Number Badge"
                  value={item.number}
                  onChange={(v) =>
                    updateSpecialties((list) =>
                      arrayHelpers.updateAt(list, idx, { number: v })
                    )
                  }
                />
                <div className="sm:col-span-2">
                  <TextField
                    label="Specialty Label"
                    value={item.label}
                    onChange={(v) =>
                      updateSpecialties((list) =>
                        arrayHelpers.updateAt(list, idx, { label: v })
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Tools Marquee"
        action={
          <AddItemButton
            label="Add Tool"
            onClick={() =>
              updateTools((list) => [...list, { name: "New Tool", code: "Nt" }])
            }
          />
        }
      >
        <div className="mb-4">
          <TextField
            label="Marquee Section Label"
            value={toolsSection.label}
            onChange={(v) =>
              updateSection("toolsSection", (prev) => ({ ...prev, label: v }))
            }
          />
        </div>
        <div className="space-y-4">
          {toolsSection.tools.map((tool, idx) => (
            <div
              key={`${tool.name}-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={toolsSection.tools.length}
                title={tool.name || "Tool"}
                onMoveUp={() =>
                  updateTools((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateTools((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateTools((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <TextField
                  label="2-Letter Code"
                  value={tool.code}
                  onChange={(v) =>
                    updateTools((list) =>
                      arrayHelpers.updateAt(list, idx, { code: v })
                    )
                  }
                />
                <div className="sm:col-span-2">
                  <TextField
                    label="Tool Name"
                    value={tool.name}
                    onChange={(v) =>
                      updateTools((list) =>
                        arrayHelpers.updateAt(list, idx, { name: v })
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function AboutEditor() {
  const { content, updateSection } = useContent();
  const { about } = content;

  const updateAbout = (patch) => updateSection("about", (prev) => ({ ...prev, ...patch }));
  const updateImages = (fn) =>
    updateSection("about", (prev) => ({ ...prev, images: fn(prev.images) }));
  const updateStats = (fn) =>
    updateSection("about", (prev) => ({ ...prev, stats: fn(prev.stats) }));

  return (
    <div className="space-y-6">
      <AdminCard title="About Copy">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={about.eyebrow}
              onChange={(v) => updateAbout({ eyebrow: v })}
            />
            <TextField
              label="Title"
              value={about.title}
              onChange={(v) => updateAbout({ title: v })}
            />
          </div>
          <TextAreaField
            label="Primary Bio"
            value={about.description}
            onChange={(v) => updateAbout({ description: v })}
          />
          <TextAreaField
            label="Subtext"
            rows={2}
            value={about.subtext}
            onChange={(v) => updateAbout({ subtext: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="CTA Label"
              value={about.ctaLabel}
              onChange={(v) => updateAbout({ ctaLabel: v })}
            />
            <TextField
              label="CTA Link"
              value={about.ctaHref}
              onChange={(v) => updateAbout({ ctaHref: v })}
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="About Image Cards"
        action={
          <AddItemButton
            label="Add Card"
            onClick={() =>
              updateImages((list) => [
                ...list,
                {
                  src: "/images/about-1.svg",
                  alt: "Design showcase",
                  caption: "New Highlight",
                },
              ])
            }
          />
        }
      >
        <div className="space-y-4">
          {about.images.map((item, idx) => (
            <div
              key={`about-img-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={about.images.length}
                title={item.caption || "Image Card"}
                onMoveUp={() =>
                  updateImages((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateImages((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateImages((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="space-y-4">
                <ImagePickerField
                  label="Card Image"
                  value={item.src}
                  onChange={(v) =>
                    updateImages((list) =>
                      arrayHelpers.updateAt(list, idx, { src: v })
                    )
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    label="Caption"
                    value={item.caption}
                    onChange={(v) =>
                      updateImages((list) =>
                        arrayHelpers.updateAt(list, idx, { caption: v })
                      )
                    }
                  />
                  <TextField
                    label="Alt Text"
                    value={item.alt}
                    onChange={(v) =>
                      updateImages((list) =>
                        arrayHelpers.updateAt(list, idx, { alt: v })
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Stats Strip"
        action={
          <AddItemButton
            label="Add Stat"
            onClick={() =>
              updateStats((list) => [...list, { value: "100%", label: "New Stat" }])
            }
          />
        }
      >
        <div className="space-y-4">
          {about.stats.map((stat, idx) => (
            <div
              key={`stat-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={about.stats.length}
                title={`${stat.value} ${stat.label}`}
                onMoveUp={() =>
                  updateStats((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateStats((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateStats((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Stat Value"
                  value={stat.value}
                  onChange={(v) =>
                    updateStats((list) =>
                      arrayHelpers.updateAt(list, idx, { value: v })
                    )
                  }
                />
                <TextField
                  label="Stat Label"
                  value={stat.label}
                  onChange={(v) =>
                    updateStats((list) =>
                      arrayHelpers.updateAt(list, idx, { label: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function ServicesEditor() {
  const { content, updateSection } = useContent();
  const { services } = content;

  const updateServices = (patch) =>
    updateSection("services", (prev) => ({ ...prev, ...patch }));
  const updateItems = (fn) =>
    updateSection("services", (prev) => ({ ...prev, items: fn(prev.items) }));
  const updateFeature = (patch) =>
    updateSection("services", (prev) => ({
      ...prev,
      featureCard: { ...prev.featureCard, ...patch },
    }));

  return (
    <div className="space-y-6">
      <AdminCard title="Services Header">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={services.eyebrow}
              onChange={(v) => updateServices({ eyebrow: v })}
            />
            <TextField
              label="Section Title"
              value={services.title}
              onChange={(v) => updateServices({ title: v })}
            />
          </div>
          <TextAreaField
            label="Intro Description"
            value={services.description}
            onChange={(v) => updateServices({ description: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="CTA Label"
              value={services.ctaLabel}
              onChange={(v) => updateServices({ ctaLabel: v })}
            />
            <TextField
              label="CTA Link"
              value={services.ctaHref}
              onChange={(v) => updateServices({ ctaHref: v })}
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="Service Cards"
        action={
          <AddItemButton
            label="Add Service"
            onClick={() =>
              updateItems((list) => [
                ...list,
                {
                  id: `service_${Date.now()}`,
                  caption: "Focused execution.",
                  title: "New Service",
                  description: "Describe what is included in this service.",
                  icon: "Sparkles",
                },
              ])
            }
          />
        }
      >
        <div className="space-y-4">
          {services.items.map((item, idx) => (
            <div
              key={item.id || idx}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={services.items.length}
                title={item.title || "Service"}
                onMoveUp={() =>
                  updateItems((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateItems((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateItems((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <TextField
                    label="Blue Caption"
                    value={item.caption}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { caption: v })
                      )
                    }
                  />
                  <TextField
                    label="Service Title"
                    value={item.title}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { title: v })
                      )
                    }
                  />
                  <SelectField
                    label="Icon"
                    value={item.icon}
                    options={SERVICE_ICON_NAMES}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { icon: v })
                      )
                    }
                  />
                </div>
                <TextAreaField
                  label="Description"
                  rows={2}
                  value={item.description}
                  onChange={(v) =>
                    updateItems((list) =>
                      arrayHelpers.updateAt(list, idx, { description: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Wide Feature Card">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={services.featureCard.eyebrow}
              onChange={(v) => updateFeature({ eyebrow: v })}
            />
            <TextField
              label="Title"
              value={services.featureCard.title}
              onChange={(v) => updateFeature({ title: v })}
            />
          </div>
          <TextAreaField
            label="Description"
            rows={2}
            value={services.featureCard.description}
            onChange={(v) => updateFeature({ description: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Button Label"
              value={services.featureCard.ctaLabel}
              onChange={(v) => updateFeature({ ctaLabel: v })}
            />
            <TextField
              label="Button Link"
              value={services.featureCard.ctaHref}
              onChange={(v) => updateFeature({ ctaHref: v })}
            />
          </div>
        </div>
      </AdminCard>
    </div>
  );
}

export function ProjectsEditor() {
  const { content, updateSection } = useContent();
  const { projects } = content;

  const updateProjects = (patch) =>
    updateSection("projects", (prev) => ({ ...prev, ...patch }));
  const updateItems = (fn) =>
    updateSection("projects", (prev) => ({ ...prev, items: fn(prev.items) }));

  return (
    <div className="space-y-6">
      <AdminCard title="Projects Header">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <TextField
              label="Eyebrow"
              value={projects.eyebrow}
              onChange={(v) => updateProjects({ eyebrow: v })}
            />
            <TextField
              label="Title"
              value={projects.title}
              onChange={(v) => updateProjects({ title: v })}
            />
            <TextField
              label="Hover Overlay Label"
              value={projects.viewLabel}
              onChange={(v) => updateProjects({ viewLabel: v })}
            />
          </div>
          <TextAreaField
            label="Subtitle"
            rows={2}
            value={projects.subtitle}
            onChange={(v) => updateProjects({ subtitle: v })}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Portfolio Projects"
        subtitle="Add, edit, upload thumbnails, or reorder featured projects."
        action={
          <AddItemButton
            label="Add Project"
            onClick={() =>
              updateItems((list) => [
                ...list,
                {
                  id: `proj_${Date.now()}`,
                  title: "New Project",
                  category: "Brand & Visual Design",
                  year: "2026",
                  image: "/images/project-1.svg",
                  alt: "New project preview",
                  link: "#",
                },
              ])
            }
          />
        }
      >
        <div className="space-y-5">
          {projects.items.map((project, idx) => (
            <div
              key={project.id || idx}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={projects.items.length}
                title={project.title || "Project"}
                onMoveUp={() =>
                  updateItems((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateItems((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateItems((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="space-y-4">
                <ImagePickerField
                  label="Project Thumbnail"
                  value={project.image}
                  onChange={(v) =>
                    updateItems((list) =>
                      arrayHelpers.updateAt(list, idx, { image: v })
                    )
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    label="Project Title"
                    value={project.title}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { title: v })
                      )
                    }
                  />
                  <TextField
                    label="Category"
                    value={project.category}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { category: v })
                      )
                    }
                  />
                  <TextField
                    label="Year"
                    value={project.year}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { year: v })
                      )
                    }
                  />
                  <TextAreaField
                    label="Project description"
                    value={project.description || ""}
                    onChange={(description) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { description })
                      )
                    }
                  />
                  <TextField
                    label="Project URL (e.g. Behance link)"
                    value={project.link}
                    onChange={(v) =>
                      updateItems((list) =>
                        arrayHelpers.updateAt(list, idx, { link: v })
                      )
                    }
                  />
                </div>
                <TextField
                  label="Image Alt Text"
                  value={project.alt}
                  onChange={(v) =>
                    updateItems((list) =>
                      arrayHelpers.updateAt(list, idx, { alt: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function ProcessAndTestimonialsEditor() {
  const { content, updateSection } = useContent();
  const { process, testimonials } = content;

  const updateProcess = (patch) =>
    updateSection("process", (prev) => ({ ...prev, ...patch }));
  const updateSteps = (fn) =>
    updateSection("process", (prev) => ({ ...prev, steps: fn(prev.steps) }));
  const updateTestimonials = (patch) =>
    updateSection("testimonials", (prev) => ({ ...prev, ...patch }));
  const updateTestimonialItems = (fn) =>
    updateSection("testimonials", (prev) => ({ ...prev, items: fn(prev.items) }));

  return (
    <div className="space-y-6">
      <AdminCard
        title="Creative Process Steps"
        action={
          <AddItemButton
            label="Add Step"
            onClick={() =>
              updateSteps((list) => [
                ...list,
                {
                  step: `0${list.length + 1}`,
                  title: "New Step",
                  description: "Describe this phase.",
                },
              ])
            }
          />
        }
      >
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Eyebrow"
            value={process.eyebrow}
            onChange={(v) => updateProcess({ eyebrow: v })}
          />
          <TextField
            label="Title"
            value={process.title}
            onChange={(v) => updateProcess({ title: v })}
          />
        </div>
        <div className="space-y-4">
          {process.steps.map((step, idx) => (
            <div
              key={`${step.step}-${idx}`}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={process.steps.length}
                title={`${step.step} — ${step.title}`}
                onMoveUp={() =>
                  updateSteps((list) => arrayHelpers.move(list, idx, idx - 1))
                }
                onMoveDown={() =>
                  updateSteps((list) => arrayHelpers.move(list, idx, idx + 1))
                }
                onDelete={() =>
                  updateSteps((list) => arrayHelpers.removeAt(list, idx))
                }
              />
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <TextField
                    label="Step Number"
                    value={step.step}
                    onChange={(v) =>
                      updateSteps((list) =>
                        arrayHelpers.updateAt(list, idx, { step: v })
                      )
                    }
                  />
                  <div className="sm:col-span-2">
                    <TextField
                      label="Step Title"
                      value={step.title}
                      onChange={(v) =>
                        updateSteps((list) =>
                          arrayHelpers.updateAt(list, idx, { title: v })
                        )
                      }
                    />
                  </div>
                </div>
                <TextAreaField
                  label="Description"
                  rows={2}
                  value={step.description}
                  onChange={(v) =>
                    updateSteps((list) =>
                      arrayHelpers.updateAt(list, idx, { description: v })
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Testimonials"
        action={
          <AddItemButton
            label="Add Testimonial"
            onClick={() =>
              updateTestimonialItems((list) => [
                ...list,
                {
                  id: `t_${Date.now()}`,
                  quote: "Sample testimonial text — replace later.",
                  name: "Client Name",
                  role: "Role, Organization",
                },
              ])
            }
          />
        }
      >
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Eyebrow"
            value={testimonials.eyebrow}
            onChange={(v) => updateTestimonials({ eyebrow: v })}
          />
          <TextField
            label="Title"
            value={testimonials.title}
            onChange={(v) => updateTestimonials({ title: v })}
          />
        </div>
        <div className="space-y-4">
          {testimonials.items.map((item, idx) => (
            <div
              key={item.id || idx}
              className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
            >
              <ListItemToolbar
                index={idx}
                total={testimonials.items.length}
                title={item.name || "Testimonial"}
                onMoveUp={() =>
                  updateTestimonialItems((list) =>
                    arrayHelpers.move(list, idx, idx - 1)
                  )
                }
                onMoveDown={() =>
                  updateTestimonialItems((list) =>
                    arrayHelpers.move(list, idx, idx + 1)
                  )
                }
                onDelete={() =>
                  updateTestimonialItems((list) =>
                    arrayHelpers.removeAt(list, idx)
                  )
                }
              />
              <div className="space-y-4">
                <TextAreaField
                  label="Quote"
                  rows={2}
                  value={item.quote}
                  onChange={(v) =>
                    updateTestimonialItems((list) =>
                      arrayHelpers.updateAt(list, idx, { quote: v })
                    )
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    label="Author Name"
                    value={item.name}
                    onChange={(v) =>
                      updateTestimonialItems((list) =>
                        arrayHelpers.updateAt(list, idx, { name: v })
                      )
                    }
                  />
                  <TextField
                    label="Role / Organization"
                    value={item.role}
                    onChange={(v) =>
                      updateTestimonialItems((list) =>
                        arrayHelpers.updateAt(list, idx, { role: v })
                      )
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function CtaAndContactEditor() {
  const { content, updateSection } = useContent();
  const { cta, contact } = content;

  const updateCta = (patch) => updateSection("cta", (prev) => ({ ...prev, ...patch }));
  const updateContact = (patch) =>
    updateSection("contact", (prev) => ({ ...prev, ...patch }));
  const updateForm = (patch) =>
    updateSection("contact", (prev) => ({
      ...prev,
      form: { ...prev.form, ...patch },
    }));

  return (
    <div className="space-y-6">
      <AdminCard title="CTA Banner">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={cta.eyebrow}
              onChange={(v) => updateCta({ eyebrow: v })}
            />
            <TextField
              label="Heading"
              value={cta.title}
              onChange={(v) => updateCta({ title: v })}
            />
          </div>
          <TextAreaField
            label="Description"
            rows={2}
            value={cta.description}
            onChange={(v) => updateCta({ description: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Button Label"
              value={cta.buttonLabel}
              onChange={(v) => updateCta({ buttonLabel: v })}
            />
            <TextField
              label="Button Link"
              value={cta.buttonHref}
              onChange={(v) => updateCta({ buttonHref: v })}
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Contact Section & Form Copy">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Eyebrow"
              value={contact.eyebrow}
              onChange={(v) => updateContact({ eyebrow: v })}
            />
            <TextField
              label="Title"
              value={contact.title}
              onChange={(v) => updateContact({ title: v })}
            />
          </div>
          <TextAreaField
            label="Intro Description"
            rows={2}
            value={contact.description}
            onChange={(v) => updateContact({ description: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Submit Button Label"
              value={contact.form.submitLabel}
              onChange={(v) => updateForm({ submitLabel: v })}
            />
            <TextField
              label="Success Badge Title"
              value={contact.form.successTitle}
              onChange={(v) => updateForm({ successTitle: v })}
            />
          </div>
          <TextAreaField
            label="Success Message Body"
            rows={2}
            value={contact.form.successBody}
            onChange={(v) => updateForm({ successBody: v })}
          />
        </div>
      </AdminCard>
    </div>
  );
}

export function ThemeEditor() {
  const { theme, setTheme } = useContent();

  const colorFields = [
    { key: "accent", label: "Primary / Accent", fallback: defaultTheme.accent },
    { key: "bg", label: "Background / Surfaces", fallback: defaultTheme.bg },
    { key: "text", label: "Text / Contrast", fallback: defaultTheme.text },
  ];

  return (
    <AdminCard
      title="3-Color Theme Tokens"
      subtitle="Updates --color-accent, --color-bg, and --color-text live across the site."
      action={
        <button
          type="button"
          onClick={() => setTheme(defaultTheme)}
          className="inline-flex items-center gap-2 rounded-full border border-text/[0.12] bg-bg px-4 py-2 text-xs font-semibold text-text transition-colors hover:border-accent/60"
        >
          <RotateCcw className="h-3.5 w-3.5 text-accent" />
          <span>Reset 3-Color Defaults</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {colorFields.map(({ key, label, fallback }) => (
          <div
            key={key}
            className="rounded-2xl border border-text/[0.08] bg-bg/60 p-4"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-text/60">
              {label}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="color"
                aria-label={label}
                value={theme[key] || fallback}
                onChange={(e) =>
                  setTheme((prev) => ({ ...prev, [key]: e.target.value }))
                }
                className="h-11 w-14 cursor-pointer rounded-xl border border-text/[0.15] bg-transparent p-0.5"
              />
              <input
                type="text"
                value={theme[key] || ""}
                onChange={(e) =>
                  setTheme((prev) => ({ ...prev, [key]: e.target.value }))
                }
                className="w-full rounded-xl border border-text/[0.12] bg-bg px-3 py-2 font-mono text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>
            <p className="mt-2 text-xs text-text/45">Default: {fallback}</p>
          </div>
        ))}
      </div>
    </AdminCard>
  );
}

export function InboxEditor() {
  const { messages, toggleMessageRead, deleteMessage, clearMessages } = useContent();

  return (
    <AdminCard
      title="Contact Form Inbox"
      subtitle="Messages submitted through your portfolio contact form in this browser."
      action={
        messages.length > 0 ? (
          <button
            type="button"
            onClick={clearMessages}
            className="inline-flex items-center gap-1.5 rounded-full border border-text/[0.12] bg-bg px-4 py-2 text-xs font-semibold text-text/80 transition-colors hover:border-accent/50 hover:text-text"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear Inbox</span>
          </button>
        ) : null
      }
    >
      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-text/[0.12] bg-bg/40 p-10 text-center">
          <p className="font-heading text-base font-semibold text-text/80">
            No messages yet
          </p>
          <p className="mt-1 text-sm text-text/50">
            Submissions from the Contact section will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <article
              key={msg.id}
              className={`rounded-2xl border p-5 transition-colors ${
                msg.read
                  ? "border-text/[0.08] bg-bg/50"
                  : "border-accent/50 bg-accent/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h4 className="font-heading text-base font-bold text-text">
                      {msg.name}
                    </h4>
                    {!msg.read && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 font-heading text-[11px] font-semibold text-text">
                        New
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${msg.email}`}
                    className="mt-0.5 block text-xs text-accent hover:underline"
                  >
                    {msg.email}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-text/50">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleMessageRead(msg.id)}
                    aria-label={msg.read ? "Mark as unread" : "Mark as read"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-text/[0.12] bg-bg text-text/80 hover:border-accent/50"
                  >
                    {msg.read ? (
                      <Mail className="h-3.5 w-3.5" />
                    ) : (
                      <MailOpen className="h-3.5 w-3.5 text-accent" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMessage(msg.id)}
                    aria-label="Delete message"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-text/[0.12] bg-bg text-text/80 hover:border-accent/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text/80">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </AdminCard>
  );
}
