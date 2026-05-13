import * as $protobuf from "protobufjs";
import Long = require("long");
/** Properties of a OTSetup. */
export interface IOTSetup {

    /** OTSetup publicKey */
    publicKey: Uint8Array;

    /** OTSetup randomSeed */
    randomSeed: Uint8Array;

    /** Unknown fields preserved while decoding */
    $unknowns?: Uint8Array[];
}

/** Represents a OTSetup. */
export class OTSetup implements IOTSetup {

    /**
     * Constructs a new OTSetup.
     * @param [properties] Properties to set
     */
    constructor(properties?: IOTSetup);

    /** Unknown fields preserved while decoding */
    public $unknowns?: Uint8Array[];

    /** OTSetup publicKey. */
    public publicKey: Uint8Array;

    /** OTSetup randomSeed. */
    public randomSeed: Uint8Array;

    /**
     * Creates a new OTSetup instance using the specified properties.
     * @param [properties] Properties to set
     * @returns OTSetup instance
     */
    public static create(properties?: IOTSetup): OTSetup;

    /**
     * Encodes the specified OTSetup message. Does not implicitly {@link OTSetup.verify|verify} messages.
     * @param message OTSetup message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IOTSetup, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified OTSetup message, length delimited. Does not implicitly {@link OTSetup.verify|verify} messages.
     * @param message OTSetup message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IOTSetup, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a OTSetup message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns OTSetup
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): OTSetup;

    /**
     * Decodes a OTSetup message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns OTSetup
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): OTSetup;

    /**
     * Verifies a OTSetup message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a OTSetup message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns OTSetup
     */
    public static fromObject(object: { [k: string]: any }): OTSetup;

    /**
     * Creates a plain object from a OTSetup message. Also converts values to other types if specified.
     * @param message OTSetup
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: OTSetup, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this OTSetup to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the type url for OTSetup
     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns The type url
     */
    public static getTypeUrl(prefix?: string): string;
}

/** Properties of a OTResponse. */
export interface IOTResponse {

    /** OTResponse encryptedValues */
    encryptedValues?: (Uint8Array[]|null);

    /** Unknown fields preserved while decoding */
    $unknowns?: Uint8Array[];
}

/** Represents a OTResponse. */
export class OTResponse implements IOTResponse {

    /**
     * Constructs a new OTResponse.
     * @param [properties] Properties to set
     */
    constructor(properties?: IOTResponse);

    /** Unknown fields preserved while decoding */
    public $unknowns?: Uint8Array[];

    /** OTResponse encryptedValues. */
    public encryptedValues: Uint8Array[];

    /**
     * Creates a new OTResponse instance using the specified properties.
     * @param [properties] Properties to set
     * @returns OTResponse instance
     */
    public static create(properties?: IOTResponse): OTResponse;

    /**
     * Encodes the specified OTResponse message. Does not implicitly {@link OTResponse.verify|verify} messages.
     * @param message OTResponse message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IOTResponse, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified OTResponse message, length delimited. Does not implicitly {@link OTResponse.verify|verify} messages.
     * @param message OTResponse message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IOTResponse, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a OTResponse message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns OTResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): OTResponse;

    /**
     * Decodes a OTResponse message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns OTResponse
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): OTResponse;

    /**
     * Verifies a OTResponse message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a OTResponse message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns OTResponse
     */
    public static fromObject(object: { [k: string]: any }): OTResponse;

    /**
     * Creates a plain object from a OTResponse message. Also converts values to other types if specified.
     * @param message OTResponse
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: OTResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this OTResponse to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the type url for OTResponse
     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns The type url
     */
    public static getTypeUrl(prefix?: string): string;
}

/** Properties of a ShareResult. */
export interface IShareResult {

    /** ShareResult serverShare */
    serverShare: Uint8Array;

    /** Unknown fields preserved while decoding */
    $unknowns?: Uint8Array[];
}

/** Represents a ShareResult. */
export class ShareResult implements IShareResult {

    /**
     * Constructs a new ShareResult.
     * @param [properties] Properties to set
     */
    constructor(properties?: IShareResult);

    /** Unknown fields preserved while decoding */
    public $unknowns?: Uint8Array[];

    /** ShareResult serverShare. */
    public serverShare: Uint8Array;

    /**
     * Creates a new ShareResult instance using the specified properties.
     * @param [properties] Properties to set
     * @returns ShareResult instance
     */
    public static create(properties?: IShareResult): ShareResult;

    /**
     * Encodes the specified ShareResult message. Does not implicitly {@link ShareResult.verify|verify} messages.
     * @param message ShareResult message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IShareResult, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified ShareResult message, length delimited. Does not implicitly {@link ShareResult.verify|verify} messages.
     * @param message ShareResult message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IShareResult, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a ShareResult message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns ShareResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): ShareResult;

    /**
     * Decodes a ShareResult message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns ShareResult
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): ShareResult;

    /**
     * Verifies a ShareResult message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a ShareResult message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns ShareResult
     */
    public static fromObject(object: { [k: string]: any }): ShareResult;

    /**
     * Creates a plain object from a ShareResult message. Also converts values to other types if specified.
     * @param message ShareResult
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: ShareResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this ShareResult to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the type url for ShareResult
     * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
     * @returns The type url
     */
    public static getTypeUrl(prefix?: string): string;
}
