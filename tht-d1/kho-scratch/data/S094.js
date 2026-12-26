makeLesson("S094", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Lọc"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Hợp",
        0
      ],
      [
        "set",
        "Loại",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Giữa"
      ],
      [
        "wipe",
        "Máy"
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "Số",
            1
          ],
          [
            "set",
            "Nv",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Đơn"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Kết",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Đơn"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Nv"
              ],
              [
                "var",
                "Chọn"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Số"
                ],
                "Giữa"
              ],
              [
                "push",
                [
                  "var",
                  "Kết"
                ],
                "Máy"
              ]
            ],
            [
              [
                "add",
                "Loại",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "j",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Giữa"
        ],
        [
          [
            "set",
            "Kết",
            [
              "item",
              [
                "var",
                "j"
              ],
              "Máy"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Kết"
              ],
              [
                "var",
                "Vui"
              ]
            ],
            [
              [
                "add",
                "Hợp",
                1
              ],
              [
                "add",
                "Tổng",
                [
                  "item",
                  [
                    "var",
                    "j"
                  ],
                  "Giữa"
                ]
              ],
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "j"
                  ],
                  "Giữa"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "Loại",
                1
              ]
            ]
          ],
          [
            "add",
            "j",
            1
          ]
        ]
      ],
      [
        "send",
        "Chốt"
      ],
      [
        "say",
        [
          "join",
          "Hợp ",
          [
            "var",
            "Hợp"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Vui",
        1
      ],
      [
        "set",
        "Hợp",
        0
      ],
      [
        "set",
        "Loại",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Biển",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Giữa"
      ],
      [
        "wipe",
        "Máy"
      ],
      [
        "say",
        "Gắn nhãn"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Chọn"
            ],
            2
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Nhân vật ",
          [
            "var",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Vui",
        [
          "-",
          1,
          [
            "var",
            "Vui"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Vui"
          ],
          1
        ],
        [
          [
            "say",
            "Kết vui"
          ]
        ],
        [
          [
            "say",
            "Kết buồn"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          0
        ],
        [
          [
            "say",
            "Chọn nhân vật"
          ]
        ],
        [
          [
            "send",
            "Lọc"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Chốt"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Hợp"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Chốt"
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Tổng"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chốt"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Hợp"
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Chọn",
    "Vui",
    "i",
    "Số",
    "Nv",
    "Kết",
    "j",
    "Hợp",
    "Loại",
    "Tổng",
    "Giờ",
    "Biển"
  ],
  "lists": {
    "Dãy": [],
    "Đơn": [
      1,
      1,
      2,
      0,
      1,
      0,
      1,
      1
    ],
    "Giữa": [],
    "Máy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Số",
    "Nv",
    "Kết",
    "j"
  ],
  "bugs": [
    {
      "path": [
        0,
        12,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Kết"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chọn": 1,
    "Vui": 1,
    "Hợp": 2,
    "Loại": 2,
    "Tổng": 5,
    "Giờ": 2,
    "Biển": 5,
    "list": "1,4",
    "say": "Hợp 2"
  },
  "hint": "Bỏ qua kết:Thay biến Vui bằng 0.",
  "positions": [
    [
      -40,
      10
    ],
    [
      70,
      20
    ],
    [
      -145,
      92
    ],
    [
      5,
      95
    ],
    [
      5,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    24,
    24,
    60
  ],
  "layers": [
    5,
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Tủ có 4 truyện: nhân vật 1 vui, nhân vật 2 buồn, nhân vật 1 buồn, nhân vật 1 vui. Bấm Thẻ số để chọn nhân vật 1 hoặc 2; bấm Bạn nhỏ để đổi kết vui/buồn. Bấm Cú lọc hai lần và đọc số truyện phù hợp. Chưa chọn nhân vật thì nhắc.",
    "call": "Cú giới thiệu truyện hợp cả hai ý",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 1,
          "Vui": 1,
          "Hợp": 2,
          "Loại": 2,
          "Tổng": 5,
          "Giờ": 2,
          "Biển": 5,
          "list": "1,4",
          "say": "Hợp 2"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 1,
          "Vui": 0,
          "Hợp": 1,
          "Loại": 3,
          "Tổng": 3,
          "Giờ": 1,
          "Biển": 3,
          "list": "3",
          "say": "Hợp 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 2,
          "Vui": 1,
          "Hợp": 0,
          "Loại": 4,
          "Tổng": 0,
          "Giờ": 0,
          "Biển": 0,
          "list": "",
          "say": "Hợp 0"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 1,
          "Vui": 0,
          "Hợp": 1,
          "Loại": 3,
          "Tổng": 3,
          "Giờ": 1,
          "Biển": 3,
          "list": "3",
          "say": "Hợp 1"
        }
      }
    ]
  },
  "printCompact": true
});
