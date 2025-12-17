PrepareForCutting.prototype.removeDuplicates = function(di, op, report, options) {
    var doc = di.getDocument();
    var ids = doc.queryAllEntities();
    var hashRegister = {};
    var tolerance = options.duplicateToleranceMm;

    var quantize = function(val) {
        return Math.round(val / tolerance) * tolerance;
    };

    var pointKey = function(p) {
        return quantize(p.x) + "," + quantize(p.y);
    };

    for (var i = 0; i < ids.length; i++) {
        var entity = doc.queryEntity(ids[i]);
        if (isNull(entity) || !entity.isFinite()) {
            continue;
        }

        var hash = "";
        var entityType = "";

        if (isLineEntity(entity)) {
            entityType = "line";
            var p1_key = pointKey(entity.getStartPoint());
            var p2_key = pointKey(entity.getEndPoint());
            if (p1_key < p2_key) {
                hash = "L:" + p1_key + ";" + p2_key;
            } else {
                hash = "L:" + p2_key + ";" + p1_key;
            }
        } else if (isArcEntity(entity)) {
            entityType = "arc";
            var center_key = pointKey(entity.getCenter());
            var radius_quant = quantize(entity.getRadius());
            var startAngle_quant = Math.round(entity.getStartAngle() * 1000) / 1000;
            var endAngle_quant = Math.round(entity.getEndAngle() * 1000) / 1000;
            hash = "A:" + center_key + ";r:" + radius_quant + ";sa:" + startAngle_quant + ";ea:" + endAngle_quant;
        } else if (isCircleEntity(entity)) {
            entityType = "circle";
            var center_key = pointKey(entity.getCenter());
            var radius_quant = quantize(entity.getRadius());
            hash = "C:" + center_key + ";r:" + radius_quant;
        }

        if (hash !== "") {
            if (hashRegister[hash]) {
                if (!options.dryRun) {
                    op.deleteObject(entity);
                }
                report.duplicatesRemoved++;
                if (entityType === "line") report.duplicatesRemovedLines++;
                else if (entityType === "arc") report.duplicatesRemovedArcs++;
                else report.duplicatesRemovedOther++;
            } else {
                hashRegister[hash] = true;
            }
        }
    }
};
