router.put("/update-details/:id", async (req, res) => {
  try {
    const updated = await Owner.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updated) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Owner not found"));
    }

    return send(res, RESPONSE.SUCCESS, { owner: updated });
  } catch (error) {
    console.log("Update Owner Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});
