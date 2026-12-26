makeLesson("S477", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Quét",
        -1
      ],
      [
        "set",
        "Hạn",
        0
      ],
      [
        "set",
        "Còn",
        0
      ],
      [
        "set",
        "Báo",
        "Chưa quét"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "add",
        "Giờ",
        10
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Quét"
          ],
          -1
        ],
        [
          [
            "set",
            "Quét",
            [
              "var",
              "Giờ"
            ]
          ],
          [
            "set",
            "Hạn",
            [
              "+",
              [
                "var",
                "Quét"
              ],
              30
            ]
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
        "either",
        [
          "và",
          [
            "not",
            [
              "=",
              [
                "var",
                "Quét"
              ],
              -1
            ]
          ],
          [
            "<",
            [
              "var",
              "Giờ"
            ],
            [
              "var",
              "Hạn"
            ]
          ]
        ],
        [
          [
            "set",
            "Còn",
            [
              "-",
              [
                "var",
                "Hạn"
              ],
              [
                "var",
                "Giờ"
              ]
            ]
          ],
          [
            "set",
            "Báo",
            "Đi"
          ]
        ],
        [
          [
            "set",
            "Còn",
            0
          ],
          [
            "set",
            "Báo",
            "Dừng"
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Quét",
    "Hạn",
    "Còn",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hạn",
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 20,
    "Quét": 10,
    "Hạn": 40,
    "Còn": 20,
    "Báo": "Đi"
  },
  "hint": "Vé ngắn:Tăng bước giờ lên 5 phút, hạn còn 15.",
  "positions": [
    [
      -165,
      -90
    ],
    [
      150,
      -65
    ],
    [
      0,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ làm đồng hồ tiến 10 phút kể từ 0. Bấm Vé lần đầu để quét, hạn 30 phút từ thời điểm quét. Bấm Xe kiểm vé; lần quét sau không kéo dài hạn. Đúng giờ hết hạn thì còn 0, không được đi.",
    "call": "Hiển thị số phút vé còn dùng được",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 20,
          "Quét": 10,
          "Hạn": 40,
          "Còn": 20,
          "Báo": "Đi"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 30,
          "Còn": 0,
          "Báo": "Dừng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Quét": -1,
          "Còn": 0,
          "Báo": "Dừng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Quét": 20,
          "Còn": 30,
          "Báo": "Đi"
        }
      }
    ]
  }
});
