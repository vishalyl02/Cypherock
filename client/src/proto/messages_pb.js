/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.OTSetup = (function() {

    /**
     * Properties of a OTSetup.
     * @exports IOTSetup
     * @interface IOTSetup
     * @property {Uint8Array} publicKey OTSetup publicKey
     * @property {Uint8Array} randomSeed OTSetup randomSeed
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */

    /**
     * Constructs a new OTSetup.
     * @exports OTSetup
     * @classdesc Represents a OTSetup.
     * @implements IOTSetup
     * @constructor
     * @param {IOTSetup=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */
    function OTSetup(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OTSetup publicKey.
     * @member {Uint8Array} publicKey
     * @memberof OTSetup
     * @instance
     */
    OTSetup.prototype.publicKey = $util.newBuffer([]);

    /**
     * OTSetup randomSeed.
     * @member {Uint8Array} randomSeed
     * @memberof OTSetup
     * @instance
     */
    OTSetup.prototype.randomSeed = $util.newBuffer([]);

    /**
     * Creates a new OTSetup instance using the specified properties.
     * @function create
     * @memberof OTSetup
     * @static
     * @param {IOTSetup=} [properties] Properties to set
     * @returns {OTSetup} OTSetup instance
     */
    OTSetup.create = function create(properties) {
        return new OTSetup(properties);
    };

    /**
     * Encodes the specified OTSetup message. Does not implicitly {@link OTSetup.verify|verify} messages.
     * @function encode
     * @memberof OTSetup
     * @static
     * @param {IOTSetup} message OTSetup message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OTSetup.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.publicKey);
        writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.randomSeed);
        if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
            for (var i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Encodes the specified OTSetup message, length delimited. Does not implicitly {@link OTSetup.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OTSetup
     * @static
     * @param {IOTSetup} message OTSetup message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OTSetup.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a OTSetup message from the specified reader or buffer.
     * @function decode
     * @memberof OTSetup
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OTSetup} OTSetup
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OTSetup.decode = function decode(reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw Error("max depth exceeded");
        var end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.OTSetup();
        while (reader.pos < end) {
            var start = reader.pos;
            var tag = reader.tag();
            if (tag === _end) {
                _end = undefined;
                break;
            }
            var wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.publicKey = reader.bytes();
                    continue;
                }
            case 2: {
                    if (wireType !== 2)
                        break;
                    message.randomSeed = reader.bytes();
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            $util.makeProp(message, "$unknowns", false);
            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
        }
        if (_end !== undefined)
            throw Error("missing end group");
        if (!message.hasOwnProperty("publicKey"))
            throw $util.ProtocolError("missing required 'publicKey'", { instance: message });
        if (!message.hasOwnProperty("randomSeed"))
            throw $util.ProtocolError("missing required 'randomSeed'", { instance: message });
        return message;
    };

    /**
     * Decodes a OTSetup message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OTSetup
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OTSetup} OTSetup
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OTSetup.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a OTSetup message.
     * @function verify
     * @memberof OTSetup
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OTSetup.verify = function verify(message, _depth) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            return "max depth exceeded";
        if (!(message.publicKey && typeof message.publicKey.length === "number" || $util.isString(message.publicKey)))
            return "publicKey: buffer expected";
        if (!(message.randomSeed && typeof message.randomSeed.length === "number" || $util.isString(message.randomSeed)))
            return "randomSeed: buffer expected";
        return null;
    };

    /**
     * Creates a OTSetup message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OTSetup
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OTSetup} OTSetup
     */
    OTSetup.fromObject = function fromObject(object, _depth) {
        if (object instanceof $root.OTSetup)
            return object;
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw Error("max depth exceeded");
        var message = new $root.OTSetup();
        if (object.publicKey != null)
            if (typeof object.publicKey === "string")
                $util.base64.decode(object.publicKey, message.publicKey = $util.newBuffer($util.base64.length(object.publicKey)), 0);
            else if (object.publicKey.length >= 0)
                message.publicKey = object.publicKey;
        if (object.randomSeed != null)
            if (typeof object.randomSeed === "string")
                $util.base64.decode(object.randomSeed, message.randomSeed = $util.newBuffer($util.base64.length(object.randomSeed)), 0);
            else if (object.randomSeed.length >= 0)
                message.randomSeed = object.randomSeed;
        return message;
    };

    /**
     * Creates a plain object from a OTSetup message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OTSetup
     * @static
     * @param {OTSetup} message OTSetup
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OTSetup.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults) {
            if (options.bytes === String)
                object.publicKey = "";
            else {
                object.publicKey = [];
                if (options.bytes !== Array)
                    object.publicKey = $util.newBuffer(object.publicKey);
            }
            if (options.bytes === String)
                object.randomSeed = "";
            else {
                object.randomSeed = [];
                if (options.bytes !== Array)
                    object.randomSeed = $util.newBuffer(object.randomSeed);
            }
        }
        if (message.publicKey != null && message.hasOwnProperty("publicKey"))
            object.publicKey = options.bytes === String ? $util.base64.encode(message.publicKey, 0, message.publicKey.length) : options.bytes === Array ? Array.prototype.slice.call(message.publicKey) : message.publicKey;
        if (message.randomSeed != null && message.hasOwnProperty("randomSeed"))
            object.randomSeed = options.bytes === String ? $util.base64.encode(message.randomSeed, 0, message.randomSeed.length) : options.bytes === Array ? Array.prototype.slice.call(message.randomSeed) : message.randomSeed;
        return object;
    };

    /**
     * Converts this OTSetup to JSON.
     * @function toJSON
     * @memberof OTSetup
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OTSetup.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the type url for OTSetup
     * @function getTypeUrl
     * @memberof OTSetup
     * @static
     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns {string} The type url
     */
    OTSetup.getTypeUrl = function getTypeUrl(prefix) {
        if (prefix === undefined)
            prefix = "type.googleapis.com";
        return prefix + "/OTSetup";
    };

    return OTSetup;
})();

$root.OTResponse = (function() {

    /**
     * Properties of a OTResponse.
     * @exports IOTResponse
     * @interface IOTResponse
     * @property {Array.<Uint8Array>|null} [encryptedValues] OTResponse encryptedValues
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */

    /**
     * Constructs a new OTResponse.
     * @exports OTResponse
     * @classdesc Represents a OTResponse.
     * @implements IOTResponse
     * @constructor
     * @param {IOTResponse=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */
    function OTResponse(properties) {
        this.encryptedValues = [];
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * OTResponse encryptedValues.
     * @member {Array.<Uint8Array>} encryptedValues
     * @memberof OTResponse
     * @instance
     */
    OTResponse.prototype.encryptedValues = $util.emptyArray;

    /**
     * Creates a new OTResponse instance using the specified properties.
     * @function create
     * @memberof OTResponse
     * @static
     * @param {IOTResponse=} [properties] Properties to set
     * @returns {OTResponse} OTResponse instance
     */
    OTResponse.create = function create(properties) {
        return new OTResponse(properties);
    };

    /**
     * Encodes the specified OTResponse message. Does not implicitly {@link OTResponse.verify|verify} messages.
     * @function encode
     * @memberof OTResponse
     * @static
     * @param {IOTResponse} message OTResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OTResponse.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.encryptedValues != null && message.encryptedValues.length)
            for (var i = 0; i < message.encryptedValues.length; ++i)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.encryptedValues[i]);
        if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
            for (var i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Encodes the specified OTResponse message, length delimited. Does not implicitly {@link OTResponse.verify|verify} messages.
     * @function encodeDelimited
     * @memberof OTResponse
     * @static
     * @param {IOTResponse} message OTResponse message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    OTResponse.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a OTResponse message from the specified reader or buffer.
     * @function decode
     * @memberof OTResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {OTResponse} OTResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OTResponse.decode = function decode(reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw Error("max depth exceeded");
        var end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.OTResponse();
        while (reader.pos < end) {
            var start = reader.pos;
            var tag = reader.tag();
            if (tag === _end) {
                _end = undefined;
                break;
            }
            var wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    if (!(message.encryptedValues && message.encryptedValues.length))
                        message.encryptedValues = [];
                    message.encryptedValues.push(reader.bytes());
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            $util.makeProp(message, "$unknowns", false);
            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
        }
        if (_end !== undefined)
            throw Error("missing end group");
        return message;
    };

    /**
     * Decodes a OTResponse message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof OTResponse
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {OTResponse} OTResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    OTResponse.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a OTResponse message.
     * @function verify
     * @memberof OTResponse
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    OTResponse.verify = function verify(message, _depth) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            return "max depth exceeded";
        if (message.encryptedValues != null && message.hasOwnProperty("encryptedValues")) {
            if (!Array.isArray(message.encryptedValues))
                return "encryptedValues: array expected";
            for (var i = 0; i < message.encryptedValues.length; ++i)
                if (!(message.encryptedValues[i] && typeof message.encryptedValues[i].length === "number" || $util.isString(message.encryptedValues[i])))
                    return "encryptedValues: buffer[] expected";
        }
        return null;
    };

    /**
     * Creates a OTResponse message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof OTResponse
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {OTResponse} OTResponse
     */
    OTResponse.fromObject = function fromObject(object, _depth) {
        if (object instanceof $root.OTResponse)
            return object;
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw Error("max depth exceeded");
        var message = new $root.OTResponse();
        if (object.encryptedValues) {
            if (!Array.isArray(object.encryptedValues))
                throw TypeError(".OTResponse.encryptedValues: array expected");
            message.encryptedValues = Array(object.encryptedValues.length);
            for (var i = 0; i < object.encryptedValues.length; ++i)
                if (typeof object.encryptedValues[i] === "string")
                    $util.base64.decode(object.encryptedValues[i], message.encryptedValues[i] = $util.newBuffer($util.base64.length(object.encryptedValues[i])), 0);
                else if (object.encryptedValues[i].length >= 0)
                    message.encryptedValues[i] = object.encryptedValues[i];
        }
        return message;
    };

    /**
     * Creates a plain object from a OTResponse message. Also converts values to other types if specified.
     * @function toObject
     * @memberof OTResponse
     * @static
     * @param {OTResponse} message OTResponse
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    OTResponse.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.arrays || options.defaults)
            object.encryptedValues = [];
        if (message.encryptedValues && message.encryptedValues.length) {
            object.encryptedValues = Array(message.encryptedValues.length);
            for (var j = 0; j < message.encryptedValues.length; ++j)
                object.encryptedValues[j] = options.bytes === String ? $util.base64.encode(message.encryptedValues[j], 0, message.encryptedValues[j].length) : options.bytes === Array ? Array.prototype.slice.call(message.encryptedValues[j]) : message.encryptedValues[j];
        }
        return object;
    };

    /**
     * Converts this OTResponse to JSON.
     * @function toJSON
     * @memberof OTResponse
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    OTResponse.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the type url for OTResponse
     * @function getTypeUrl
     * @memberof OTResponse
     * @static
     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns {string} The type url
     */
    OTResponse.getTypeUrl = function getTypeUrl(prefix) {
        if (prefix === undefined)
            prefix = "type.googleapis.com";
        return prefix + "/OTResponse";
    };

    return OTResponse;
})();

$root.ShareResult = (function() {

    /**
     * Properties of a ShareResult.
     * @exports IShareResult
     * @interface IShareResult
     * @property {Uint8Array} serverShare ShareResult serverShare
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */

    /**
     * Constructs a new ShareResult.
     * @exports ShareResult
     * @classdesc Represents a ShareResult.
     * @implements IShareResult
     * @constructor
     * @param {IShareResult=} [properties] Properties to set
     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
     */
    function ShareResult(properties) {
        if (properties)
            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * ShareResult serverShare.
     * @member {Uint8Array} serverShare
     * @memberof ShareResult
     * @instance
     */
    ShareResult.prototype.serverShare = $util.newBuffer([]);

    /**
     * Creates a new ShareResult instance using the specified properties.
     * @function create
     * @memberof ShareResult
     * @static
     * @param {IShareResult=} [properties] Properties to set
     * @returns {ShareResult} ShareResult instance
     */
    ShareResult.create = function create(properties) {
        return new ShareResult(properties);
    };

    /**
     * Encodes the specified ShareResult message. Does not implicitly {@link ShareResult.verify|verify} messages.
     * @function encode
     * @memberof ShareResult
     * @static
     * @param {IShareResult} message ShareResult message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShareResult.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.serverShare);
        if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
            for (var i = 0; i < message.$unknowns.length; ++i)
                writer.raw(message.$unknowns[i]);
        return writer;
    };

    /**
     * Encodes the specified ShareResult message, length delimited. Does not implicitly {@link ShareResult.verify|verify} messages.
     * @function encodeDelimited
     * @memberof ShareResult
     * @static
     * @param {IShareResult} message ShareResult message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    ShareResult.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a ShareResult message from the specified reader or buffer.
     * @function decode
     * @memberof ShareResult
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {ShareResult} ShareResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShareResult.decode = function decode(reader, length, _end, _depth, _target) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $Reader.recursionLimit)
            throw Error("max depth exceeded");
        var end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.ShareResult();
        while (reader.pos < end) {
            var start = reader.pos;
            var tag = reader.tag();
            if (tag === _end) {
                _end = undefined;
                break;
            }
            var wireType = tag & 7;
            switch (tag >>>= 3) {
            case 1: {
                    if (wireType !== 2)
                        break;
                    message.serverShare = reader.bytes();
                    continue;
                }
            }
            reader.skipType(wireType, _depth, tag);
            $util.makeProp(message, "$unknowns", false);
            (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
        }
        if (_end !== undefined)
            throw Error("missing end group");
        if (!message.hasOwnProperty("serverShare"))
            throw $util.ProtocolError("missing required 'serverShare'", { instance: message });
        return message;
    };

    /**
     * Decodes a ShareResult message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof ShareResult
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {ShareResult} ShareResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    ShareResult.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a ShareResult message.
     * @function verify
     * @memberof ShareResult
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    ShareResult.verify = function verify(message, _depth) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            return "max depth exceeded";
        if (!(message.serverShare && typeof message.serverShare.length === "number" || $util.isString(message.serverShare)))
            return "serverShare: buffer expected";
        return null;
    };

    /**
     * Creates a ShareResult message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof ShareResult
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {ShareResult} ShareResult
     */
    ShareResult.fromObject = function fromObject(object, _depth) {
        if (object instanceof $root.ShareResult)
            return object;
        if (_depth === undefined)
            _depth = 0;
        if (_depth > $util.recursionLimit)
            throw Error("max depth exceeded");
        var message = new $root.ShareResult();
        if (object.serverShare != null)
            if (typeof object.serverShare === "string")
                $util.base64.decode(object.serverShare, message.serverShare = $util.newBuffer($util.base64.length(object.serverShare)), 0);
            else if (object.serverShare.length >= 0)
                message.serverShare = object.serverShare;
        return message;
    };

    /**
     * Creates a plain object from a ShareResult message. Also converts values to other types if specified.
     * @function toObject
     * @memberof ShareResult
     * @static
     * @param {ShareResult} message ShareResult
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    ShareResult.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        var object = {};
        if (options.defaults)
            if (options.bytes === String)
                object.serverShare = "";
            else {
                object.serverShare = [];
                if (options.bytes !== Array)
                    object.serverShare = $util.newBuffer(object.serverShare);
            }
        if (message.serverShare != null && message.hasOwnProperty("serverShare"))
            object.serverShare = options.bytes === String ? $util.base64.encode(message.serverShare, 0, message.serverShare.length) : options.bytes === Array ? Array.prototype.slice.call(message.serverShare) : message.serverShare;
        return object;
    };

    /**
     * Converts this ShareResult to JSON.
     * @function toJSON
     * @memberof ShareResult
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    ShareResult.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the type url for ShareResult
     * @function getTypeUrl
     * @memberof ShareResult
     * @static
     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns {string} The type url
     */
    ShareResult.getTypeUrl = function getTypeUrl(prefix) {
        if (prefix === undefined)
            prefix = "type.googleapis.com";
        return prefix + "/ShareResult";
    };

    return ShareResult;
})();

module.exports = $root;
