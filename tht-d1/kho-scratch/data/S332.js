makeLesson("S332", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mã",
        1
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Mã",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Mã"
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      2,
      [
        "receive",
        "Chọn"
      ],
      [
        "set",
        "Địa chỉ",
        [
          "item",
          [
            "var",
            "Mã"
          ],
          "Mẫu"
        ]
      ],
      [
        "go",
        -165,
        0
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "go",
            [
              "mx"
            ],
            [
              "my"
            ]
          ]
        ]
      ],
      [
        "set",
        "Đích",
        "Ngoài"
      ],
      [
        "if",
        [
          "<",
          [
            "distance",
            "Hòm Hoa"
          ],
          30
        ],
        [
          [
            "set",
            "Đích",
            "12 Hoa"
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "distance",
            "Hòm Sông"
          ],
          30
        ],
        [
          [
            "set",
            "Đích",
            "12 Sông"
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "distance",
            "Hòm Hoa B"
          ],
          30
        ],
        [
          [
            "set",
            "Đích",
            "14 Hoa"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đích"
          ],
          [
            "var",
            "Địa chỉ"
          ]
        ],
        [
          [
            "add",
            "Đến",
            1
          ],
          [
            "hide"
          ],
          [
            "send",
            "Báo"
          ]
        ],
        [
          [
            "go",
            -165,
            0
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Đã gửi ",
          [
            "var",
            "Địa chỉ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mã",
    "Địa chỉ",
    "Đến",
    "Đích"
  ],
  "lists": {
    "Mẫu": [
      "12 Hoa",
      "12 Sông",
      "14 Hoa"
    ]
  },
  "hiddenVars": [
    "Đích",
    "Mã"
  ],
  "bugs": [
    {
      "path": [
        3,
        7,
        1
      ],
      "kind": "variable",
      "wrong": [
        "=",
        [
          "letter",
          2,
          [
            "var",
            "Đích"
          ]
        ],
        [
          "letter",
          2,
          [
            "var",
            "Địa chỉ"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Địa chỉ": "12 Hoa",
    "Đến": 0,
    "thirdX": -165
  },
  "hint": "Địa chỉ mới:Thêm hòm 14 Sông, điều chỉnh danh sách lựa chọn.",
  "positions": [
    [
      -175,
      -120
    ],
    [
      175,
      -120
    ],
    [
      -165,
      0
    ],
    [
      -60,
      75
    ],
    [
      60,
      75
    ],
    [
      165,
      75
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    45,
    75,
    75,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ đổi thư 12 Hoa, 12 Sông, 14 Hoa. Kéo Lá thư tới đúng hòm. Phải khớp cả số nhà và tên phố trong địa chỉ hiển thị; nếu sai thì thư về nguồn. Chim sẻ báo biên nhận, thư biến mất; bấm Bạn nhỏ để lấy thư tiếp.",
    "call": "Phát biên nhận theo từng phố",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -165,
                0
              ],
              [
                0,
                30
              ],
              [
                60,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Địa chỉ": "12 Hoa",
          "Đến": 0,
          "thirdX": -165
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -165,
                0
              ],
              [
                -110,
                30
              ],
              [
                -60,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Địa chỉ": "12 Hoa",
          "Đến": 1,
          "thirdX": -60,
          "say": "Đã gửi 12 Hoa"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "drag": [
              [
                -165,
                0
              ],
              [
                0,
                30
              ],
              [
                60,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Địa chỉ": "12 Sông",
          "Đến": 1,
          "say": "Đã gửi 12 Sông"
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
            "drag": [
              [
                -165,
                0
              ],
              [
                70,
                40
              ],
              [
                165,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Địa chỉ": "14 Hoa",
          "Đến": 1,
          "say": "Đã gửi 14 Hoa"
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
            "drag": [
              [
                -165,
                0
              ],
              [
                -100,
                40
              ],
              [
                -60,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đến": 0,
          "thirdX": -165
        }
      }
    ]
  },
  "printCompact": true
});
