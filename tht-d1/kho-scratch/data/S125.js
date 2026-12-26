makeLesson("S125", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đầu",
        60
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Vị",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "say",
        "Chọn nốt"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Vị",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Vị"
            ],
            3
          ]
        ]
      ],
      [
        "set",
        "Chọn",
        [
          "item",
          [
            "var",
            "Vị"
          ],
          "Cuối"
        ]
      ],
      [
        "say",
        [
          "join",
          "Nốt ",
          [
            "var",
            "Chọn"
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
            "Chọn nốt"
          ]
        ],
        [
          [
            "set",
            "i",
            1
          ],
          [
            "repeat",
            [
              "length",
              "Dãy"
            ],
            [
              [
                "set",
                "Nốt",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ]
              ],
              [
                "note",
                [
                  "var",
                  "Nốt"
                ],
                0.25
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ],
          [
            "note",
            [
              "var",
              "Chọn"
            ],
            0.5
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Chọn"
              ],
              [
                "var",
                "Đầu"
              ]
            ],
            [
              [
                "send",
                "Liền"
              ],
              [
                "say",
                "Nối được"
              ]
            ],
            [
              [
                "send",
                "Đứt"
              ],
              [
                "say",
                "Đứt câu"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Liền"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Chọn"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đứt"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "set",
        "Giờ",
        0
      ]
    ]
  ],
  "vars": [
    "Đầu",
    "Chọn",
    "i",
    "Nốt",
    "Giờ",
    "Vị"
  ],
  "lists": {
    "Dãy": [
      60,
      64,
      67
    ],
    "Cuối": [
      67,
      64,
      60
    ]
  },
  "hiddenVars": [
    "i",
    "Nốt",
    "Vị"
  ],
  "bugs": [
    {
      "path": [
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đầu",
        61
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đầu": 60,
    "Chọn": 60,
    "Giờ": 60,
    "otherWear": 2,
    "notes": 4,
    "say": "Nối được"
  },
  "hint": "Lệch nốt:Đổi Đầu 60 thành 61.",
  "positions": [
    [
      -40,
      20
    ],
    [
      90,
      30
    ],
    [
      -140,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để chọn một trong ba nốt kết đã có (67,64,60). Bấm Nốt nhạc để nghe câu gốc 60,64,67, rồi kiểm nốt đã chọn. Chim sẻ chỉ đổi trang phục nếu nốt kết trùng nốt mở đầu. Thử cả đúng và sai.",
    "call": "Chim sẻ nối được hai câu liền",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đầu": 60,
          "Chọn": 60,
          "Giờ": 60,
          "otherWear": 2,
          "notes": 4,
          "say": "Nối được"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đầu": 60,
          "Chọn": 67,
          "Giờ": 0,
          "otherWear": 1,
          "notes": 4,
          "say": "Đứt câu"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đầu": 60,
          "Chọn": 64,
          "Giờ": 0,
          "otherWear": 1,
          "notes": 4,
          "say": "Đứt câu"
        }
      }
    ]
  },
  "music": true
});
