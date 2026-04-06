const { toUserDTO } = require("./userDto");
const { toProjectSummaryDTO } = require("./projectDto");

/**
 * @param {import("mongoose").Document | Record<string, unknown> | null | undefined} doc
 */
function toDocumentDTO(doc) {
  if (!doc) return null;
  const d = doc.toObject ? doc.toObject() : doc;
  const projectRef = d.project;
  const project =
    projectRef && typeof projectRef === "object" && projectRef._id
      ? toProjectSummaryDTO(projectRef)
      : projectRef;

  return {
    id: d._id != null ? d._id.toString() : String(d.id),
    name: d.name,
    fileUrl: d.fileUrl,
    project,
    uploadedBy: toUserDTO(d.uploadedBy),
    createdAt: d.createdAt,
  };
}

module.exports = { toDocumentDTO };
